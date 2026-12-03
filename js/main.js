/**
 * main.js
 * Entry point for Space Station Mystery.
 * Connects to the HTML5 Canvas and verifies that the initial setup works.
 */

const canvas = document.getElementById("gameCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

function drawInitialScene() {
  if (!ctx) {
    console.error("Could not find #gameCanvas or 2D context.");
    return;
  }

  // Fill canvas with a deep space background
  ctx.fillStyle = "#050814";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw a few simple background stars
  const stars = [
    { x: 90, y: 70, r: 1.5 },
    { x: 210, y: 140, r: 1.2 },
    { x: 340, y: 55, r: 2.0 },
    { x: 480, y: 120, r: 1.3 },
    { x: 640, y: 80, r: 1.8 },
    { x: 730, y: 190, r: 1.4 },
    { x: 150, y: 310, r: 1.6 },
    { x: 290, y: 410, r: 1.2 },
    { x: 560, y: 360, r: 1.9 },
    { x: 690, y: 430, r: 1.3 },
  ];

  ctx.fillStyle = "#e2e8f0";
  for (const star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Display a simple ready message inside the canvas
  ctx.fillStyle = "#7dd3fc";
  ctx.font = "600 22px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Space Station Mystery", canvas.width / 2, canvas.height / 2 - 12);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "15px system-ui, sans-serif";
  ctx.fillText("Canvas initialized — ready to build!", canvas.width / 2, canvas.height / 2 + 18);
}

drawInitialScene();
