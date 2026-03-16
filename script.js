const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let startX, startY;
let dragging = false;

// Sample "desktop icons"
const icons = [
  { x: 50, y: 50, size: 40 },
  { x: 150, y: 80, size: 40 },
  { x: 300, y: 200, size: 40 },
  { x: 500, y: 100, size: 40 },
  { x: 650, y: 300, size: 40 },
];

let selectedIcons = [];

// Draw all icons, highlighting selected ones
function drawIcons() {
  icons.forEach((icon) => {
    ctx.fillStyle = selectedIcons.includes(icon) ? "dodgerblue" : "lightgray";
    ctx.fillRect(icon.x, icon.y, icon.size, icon.size);
    ctx.strokeStyle = "black";
    ctx.strokeRect(icon.x, icon.y, icon.size, icon.size);
  });
}

// Clear entire canvas
function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Draw the rubber band selection rectangle
function drawSelectionBox(x, y) {
  ctx.strokeStyle = "red";
  ctx.setLineDash([5, 3]);
  ctx.strokeRect(startX, startY, x - startX, y - startY);
  ctx.setLineDash([]);
}

// Update which icons are currently inside the selection rectangle
function updateSelection(currentX, currentY) {
  selectedIcons = icons.filter((icon) => {
    const left = Math.min(startX, currentX);
    const right = Math.max(startX, currentX);
    const top = Math.min(startY, currentY);
    const bottom = Math.max(startY, currentY);

    return (
      icon.x + icon.size > left &&
      icon.x < right &&
      icon.y + icon.size > top &&
      icon.y < bottom
    );
  });
}

// Mouse event handlers
canvas.addEventListener("mousedown", (e) => {
  startX = e.offsetX;
  startY = e.offsetY;
  dragging = true;
});

canvas.addEventListener("mousemove", (e) => {
  if (!dragging) return;
  const currentX = e.offsetX;
  const currentY = e.offsetY;

  clearCanvas();
  drawIcons();
  drawSelectionBox(currentX, currentY);
  updateSelection(currentX, currentY);
});

canvas.addEventListener("mouseup", () => {
  dragging = false;
  clearCanvas();
  drawIcons();
});

// Initial draw of icons
drawIcons();
