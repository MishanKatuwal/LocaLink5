const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const dotenv = require("dotenv")
const helmet = require("helmet")
const mongoSanitize = require("express-mongo-sanitize")
const xss = require("xss-clean")
const rateLimit = require("express-rate-limit")
const { errorHandler } = require("./middleware/errorHandler")
const socketConfig = require("./config/socket")

dotenv.config()

const app = express()

// Security middleware
app.use(helmet())
app.use(mongoSanitize())
app.use(xss())

// Body parser middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
)

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again later.",
})
app.use("/api/", limiter)

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/localink")
  .then(() => console.log("✓ MongoDB connected successfully"))
  .catch((err) => {
    console.error("✗ MongoDB connection error:", err.message)
    console.error("⚠ Server will continue without database connection")
    console.error("💡 Make sure MongoDB is running: mongod")
  })

// Routes
app.use("/api/auth", require("./routes/auth.routes"))
app.use("/api/events", require("./routes/event.routes"))
app.use("/api/bookings", require("./routes/booking.routes"))
app.use("/api/users", require("./routes/user.routes"))
app.use("/api/artists", require("./routes/artist.routes"))
app.use("/api/venues", require("./routes/venue.routes"))
app.use("/api/promotions", require("./routes/promotion.routes"))
app.use("/api/feedback", require("./routes/feedback.routes"))

// Health check
app.get("/", (req, res) => {
  res.json({
    status: "OK",
    message: "LocaLink API is running",
    version: "1.0.0",
  })
})

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    mongodb: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  })
})

// Error handling middleware
app.use(errorHandler)

const PORT = process.env.PORT || 5000

const server = app.listen(PORT, () => {
  console.log(`✓ Server running on port ${PORT}`)
  console.log(`✓ Environment: ${process.env.NODE_ENV || "development"}`)
})

// Socket.io setup for real-time features
socketConfig(server)

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error("✗ Unhandled Rejection:", err.message)
  server.close(() => process.exit(1))
})

module.exports = app
