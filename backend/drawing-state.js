
import { addStroke, undoLastStroke, getRoomState } from "./rooms.js";

export function handleDrawingEvents(io, socket) {
  socket.on("joinRoom", (roomId) => {
    socket.join(roomId);
    const currentState = getRoomState(roomId);
    socket.emit("initCanvas", currentState);
  });

  socket.on("draw", ({ roomId, stroke }) => {
    addStroke(roomId, stroke);
    socket.to(roomId).emit("draw", stroke);
  });

  socket.on("undo", (roomId) => {
    undoLastStroke(roomId);
    io.to(roomId).emit("undo");
  });
}
