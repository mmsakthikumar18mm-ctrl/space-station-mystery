/**
 * collision.js
 * Simple rectangle collision helpers so the player cannot walk through walls or objects.
 */

const Collision = {
  /**
   * Returns true if two rectangles (a and b) overlap.
   * Each rectangle has { x, y, width, height }.
   */
  rectsOverlap(a, b) {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  },

  /**
   * Checks if a rectangle hits any solid obstacle in a list.
   */
  hitsObstacle(rect, obstacles) {
    for (const obstacle of obstacles) {
      if (this.rectsOverlap(rect, obstacle)) {
        return true;
      }
    }
    return false;
  },

  /**
   * Returns the distance in pixels from a player's center to the nearest edge of a rectangle.
   */
  distanceToRect(player, rect) {
    const centerX = player.x + player.width / 2;
    const centerY = player.y + player.height / 2;
    const closestX = Math.max(rect.x, Math.min(centerX, rect.x + rect.width));
    const closestY = Math.max(rect.y, Math.min(centerY, rect.y + rect.height));
    return Math.hypot(centerX - closestX, centerY - closestY);
  },

  /**
   * Finds the closest interactive object within maxDistance pixels of the player.
   */
  findNearestInteractable(player, obstacles, maxDistance = 44) {
    let nearest = null;
    let bestDistance = maxDistance;

    for (const obj of obstacles) {
      if (!obj.interactable) {
        continue;
      }

      const dist = this.distanceToRect(player, obj);
      if (dist <= bestDistance) {
        bestDistance = dist;
        nearest = obj;
      }
    }

    return nearest;
  }
};

console.log("[1/6] collision.js loaded");
