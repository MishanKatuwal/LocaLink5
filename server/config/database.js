const mongoose = require("mongoose")

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || process.env.MONGODB_URI)

    console.log(`✓ MongoDB Connected: ${conn.connection.host}`)
  } catch (error) {
    console.error(`✗ Error: ${error.message}`)
    console.error("⚠ Server will continue without database connection")
  }
}

module.exports = connectDB
