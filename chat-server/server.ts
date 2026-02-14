import express from "express"
import http from "http"
import { Server } from "socket.io"
import cors from "cors"

const app = express()
app.use(cors())

const server = http.createServer(app)

const io = new Server(server, {
  cors: { origin: "*" }
})

io.on("connection", (socket) => {
  console.log("Connected:", socket.id)

  socket.on("send_message", (msg) => {
    io.emit("receive_message", msg)
  })

  socket.on("disconnect", () => {
    console.log("Disconnected:", socket.id)
  })
})

server.listen(3000, () => {
  console.log("Server running on 3000")
})
