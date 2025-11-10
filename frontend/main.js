import {
  setColor,
  setSize,
  setEraser,
  startDrawing,
  drawLine,
  stopDrawing,
} from "./canvas.js";
import { setupWebSocket, sendStroke, sendUndo } from "./websocket.js";

setupWebSocket();

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const eraser = document.getElementById("eraser");
const undoBtn = document.getElementById("undo");

colorPicker.addEventListener("change", (e) => setColor(e.target.value));
brushSize.addEventListener("input", (e) => setSize(e.target.value));
eraser.addEventListener("click", setEraser);
undoBtn.addEventListener("click", sendUndo);

const canvas = document.getElementById("drawingCanvas");

canvas.addEventListener("mousedown", (e) => startDrawing(e.offsetX, e.offsetY));
canvas.addEventListener("mousemove", (e) => drawLine(e.offsetX, e.offsetY));
canvas.addEventListener("mouseup", () => {
  const stroke = stopDrawing();
  if (stroke && stroke.length > 1) sendStroke(stroke);
});
