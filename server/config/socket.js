const socketIO = require("socket.io")

module.exports = (server) => {
  const io = socketIO(server, {
    cors: {
      origin: process.env.CLIENT_URL || "http://localhost:5173",
      credentials: true,
    },
  })

  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id)

    // Join event room for real-time updates
    socket.on("joinEvent", (eventId) => {
      socket.join(`event-${eventId}`)
      console.log(`Client joined event room: event-${eventId}`)
    })

    // Leave event room
    socket.on("leaveEvent", (eventId) => {
      socket.leave(`event-${eventId}`)
    })

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id)
    })
  })

  // Make io accessible globally
  global.io = io

  return io
}
