
import { renderStroke, clearCanvas } from "./canvas.js";

const socket = io("http://localhost:3000");

let roomId = "global-room"; 

export function setupWebSocket() {
  socket.emit("joinRoom", roomId);

  socket.on("initCanvas", (strokes) => {
    strokes.forEach(renderStroke);
  });

  socket.on("draw", (stroke) => {
    renderStroke(stroke);
  });

  socket.on("undo", () => {
    clearCanvas();
  });
}

export function sendStroke(stroke) {
  socket.emit("draw", { roomId, stroke });
}

export function sendUndo() {
  socket.emit("undo", roomId);
}


