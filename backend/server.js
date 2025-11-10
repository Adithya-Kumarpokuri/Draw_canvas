import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("setUsername", (username) => {
    socket.data.username = username;
    io.emit(
      "userList",
      [...io.sockets.sockets.values()]
        .map((s) => s.data.username)
        .filter(Boolean)
    );
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    io.emit(
      "userList",
      [...io.sockets.sockets.values()]
        .map((s) => s.data.username)
        .filter(Boolean)
    );
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
