const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let drawing = false;
let erasing = false;
let color = document.getElementById("colorPicker").value;
let size = document.getElementById("sizeSlider").value;

let undoStack = [];
let redoStack = [];

function saveState() {
  undoStack.push(canvas.toDataURL());
  redoStack = [];
}

function restoreState(stackFrom, stackTo) {
  if (stackFrom.length === 0) return;
  const lastState = stackFrom.pop();
  const img = new Image();
  img.src = lastState;
  img.onload = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
  };
  stackTo.push(canvas.toDataURL());
}


document.getElementById("colorPicker").addEventListener("change", (e) => {
  color = e.target.value;
  erasing = false;
  ctx.globalCompositeOperation = "source-over";
});

document.getElementById("sizeSlider").addEventListener("input", (e) => {
  size = e.target.value;
});

document.getElementById("eraserBtn").addEventListener("click", () => {
  erasing = !erasing;
  ctx.globalCompositeOperation = erasing ? "destination-out" : "source-over";
});

document.getElementById("undoBtn").addEventListener("click", () => restoreState(undoStack, redoStack));
document.getElementById("redoBtn").addEventListener("click", () => restoreState(redoStack, undoStack));

canvas.addEventListener("mousedown", (e) => {
  saveState();
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
});

canvas.addEventListener("mousemove", (e) => {
  if (!drawing) return;
  ctx.lineWidth = size;
  ctx.lineCap = "round";
  ctx.strokeStyle = erasing ? "rgba(0,0,0,1)" : color;
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
});

canvas.addEventListener("mouseup", () => {
  drawing = false;
  ctx.closePath();
});

canvas.addEventListener("mouseleave", () => {
  drawing = false;
});

const socket = io("https://draw-canvas-r4yi.onrender.com");

const username = prompt("Enter your username:");
socket.emit("setUsername", username);

socket.on("userList", (users) => {
  const userList = document.getElementById("userList");
  if (userList) {
    if (users.length === 0) {
      userList.textContent = "No users online";
    } else {
      userList.innerHTML = users.map(u => `<div>${u}</div>`).join("");
    }
  }
});


