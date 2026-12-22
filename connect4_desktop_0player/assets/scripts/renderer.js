const movingBoard = document.getElementById("board-container");
let colorIndex = 0;

const fs = require("fs");
const path = require("path");

const scoresPath = path.join(__dirname, "scores.json");

function loadScores() {
  const data = fs.readFileSync(scoresPath, "utf8");
  return JSON.parse(data);
}

function saveScores(scores) {
  fs.writeFileSync(scoresPath, JSON.stringify(scores, null, 2));
}

movingBoard.addEventListener("mouseenter", () => {
  window.electronAPI.setIgnoreMouse(false);
});

movingBoard.addEventListener("mouseleave", () => {
  window.electronAPI.setIgnoreMouse(true);
});

let x = 0;
let y = 0;
let speed = 5;

let speedX = speed;
let speedY = speed;

function animate() {
  const boardWidth = movingBoard.offsetWidth;
  const boardHeight = movingBoard.offsetHeight;

  const maxX = Math.max(0, window.innerWidth - boardWidth);
  const maxY = Math.max(0, window.innerHeight - boardHeight);

  x += speedX;
  y += speedY;
  let colorSwitch = false;

  if (x <= 0) {
    x = 0;
    speedX = Math.abs(speedX);
    colorSwitch = true;
  } else if (x >= maxX) {
    x = maxX;
    speedX = -Math.abs(speedX);
    colorSwitch = true;
  }

  if (y <= 0) {
    y = 0;
    speedY = Math.abs(speedY);
    colorSwitch = true;
  } else if (y >= maxY) {
    y = maxY;
    speedY = -Math.abs(speedY);
    colorSwitch = true;
  }

  const colors = ["red", "purple", "blue", "green", "yellow", "orange"];

  if (colorSwitch) {
    colorIndex = (colorIndex + 1) % colors.length;
    movingBoard.style.borderColor = colors[colorIndex];
  }

  x = Math.max(0, Math.min(x, maxX));
  y = Math.max(0, Math.min(y, maxY));

  movingBoard.style.transform = `translate(${x}px, ${y}px)`;

  requestAnimationFrame(animate);
}

animate();
