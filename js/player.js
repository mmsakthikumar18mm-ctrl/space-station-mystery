/**
 * player.js
 * Controls the Engineer player character: position, keyboard movement, and drawing.
 */

const Player = {
  x: 386,
  y: 240,
  width: 28,
  height: 32,
  speed: 200, // Pixels per second
  facing: "down",
  isMoving: false,
  walkTimer: 0,

  reset(startPos) {
    this.x = startPos.x;
    this.y = startPos.y;
    this.facing = "down";
    this.isMoving = false;
    this.walkTimer = 0;
  },

  update(deltaTime, keys, obstacles) {
    let moveX = 0;
    let moveY = 0;

    if (keys["ArrowUp"] || keys["w"]) moveY -= 1;
    if (keys["ArrowDown"] || keys["s"]) moveY += 1;
    if (keys["ArrowLeft"] || keys["a"]) moveX -= 1;
    if (keys["ArrowRight"] || keys["d"]) moveX += 1;

    this.isMoving = moveX !== 0 || moveY !== 0;

    if (!this.isMoving) {
      return;
    }

    // Track which direction the engineer is facing
    if (Math.abs(moveX) >= Math.abs(moveY)) {
      this.facing = moveX < 0 ? "left" : "right";
    } else {
      this.facing = moveY < 0 ? "up" : "down";
    }

    // Normalize diagonal movement so it isn't faster than straight movement
    if (moveX !== 0 && moveY !== 0) {
      const diagonalFactor = Math.SQRT1_2;
      moveX *= diagonalFactor;
      moveY *= diagonalFactor;
    }

    const stepX = moveX * this.speed * deltaTime;
    const stepY = moveY * this.speed * deltaTime;

    // Move horizontally first and check collisions (allows smooth wall sliding)
    const nextXBox = {
      x: this.x + stepX,
      y: this.y,
      width: this.width,
      height: this.height
    };
    if (!Collision.hitsObstacle(nextXBox, obstacles)) {
      this.x = nextXBox.x;
    }

    // Move vertically next and check collisions
    const nextYBox = {
      x: this.x,
      y: this.y + stepY,
      width: this.width,
      height: this.height
    };
    if (!Collision.hitsObstacle(nextYBox, obstacles)) {
      this.y = nextYBox.y;
    }

    this.walkTimer += deltaTime * 10;
  },

  draw(ctx) {
    const px = Math.round(this.x);
    const py = Math.round(this.y);
    const bob = this.isMoving ? Math.sin(this.walkTimer) * 2 : 0;

    // Subtle ground shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.fillRect(px + 4, py + this.height - 3, this.width - 8, 4);

    // Boots (animate slightly while walking)
    const leftFootOffset = this.isMoving ? Math.sin(this.walkTimer) * 2 : 0;
    const rightFootOffset = this.isMoving ? -Math.sin(this.walkTimer) * 2 : 0;
    ctx.fillStyle = "#475569";
    ctx.fillRect(px + 6, py + 24 + leftFootOffset, 6, 7);
    ctx.fillRect(px + 16, py + 24 + rightFootOffset, 6, 7);

    // Engineer suit torso
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(px + 5, py + 13 + bob * 0.4, 18, 12);

    // Orange engineer utility belt / stripe
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(px + 5, py + 20 + bob * 0.4, 18, 3);

    // Space helmet
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(px + 4, py + bob * 0.4, 20, 14);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(px + 4, py + bob * 0.4, 20, 14);

    // Glowing cyan visor shifted slightly toward facing direction
    ctx.fillStyle = "#38bdf8";
    let visorX = px + 7;
    let visorW = 14;
    if (this.facing === "left") {
      visorX = px + 5;
      visorW = 11;
    } else if (this.facing === "right") {
      visorX = px + 12;
      visorW = 11;
    }

    if (this.facing !== "up") {
      ctx.fillRect(visorX, py + 4 + bob * 0.4, visorW, 6);
    } else {
      // Back of helmet shows oxygen pack stripe when facing up
      ctx.fillStyle = "#64748b";
      ctx.fillRect(px + 9, py + 4 + bob * 0.4, 10, 6);
    }
  }
};

console.log("[3/6] player.js loaded");
