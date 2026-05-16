import { Injectable } from "@angular/core";
import { Scene } from "../models/scene.model";
import { Bubble } from "../models/bubble.model";
import { BubbleUtils } from "../utils/bubble-utils";
import { SceneElementUtils } from "../utils/scene-element-utils";

/**
 * Provides method to manage the physics of the scene,
 * including updating bubble positions,
 * resolving collisions,
 * and removing out-of-bounds bubbles and destroyed elements.
 */
@Injectable({
  providedIn: 'root',
})
export class PhysicsService {
  /**
   * Updates the scene based on physics calculations.
   * @param scene The scene to update.
   */
  public update(scene: Scene): void {
    const bubblesToRemove: Bubble[] = [];

    scene.bubbles.forEach(bubble => {
      const incrementX = bubble.speed * Math.cos(bubble.direction) * scene.deltaTime;
      const incrementY = bubble.speed * Math.sin(bubble.direction) * scene.deltaTime;

      bubble.x += incrementX;
      bubble.y += incrementY;

      this.resolveBubbleCollision(bubble, scene);

      if (this.isBubbleOutOfBounds(bubble, scene)) {
        bubblesToRemove.push(bubble);
      }
    });

    scene.bubbles = scene.bubbles.filter(bubble => !bubblesToRemove.includes(bubble));
  }

  private resolveBubbleCollision(bubble: Bubble, scene: Scene): void {
    const newDirection = BubbleUtils.calcNewDirection(bubble, scene);

    this.resolveElementsPenetration(bubble, scene);

    bubble.direction = newDirection;
  }

  private resolveElementsPenetration(bubble: Bubble, scene: Scene): void {
    const bubbleBox = BubbleUtils.getBoundingBox(bubble);

    for (const element of scene.elements) {
      const elementBox = SceneElementUtils.getBoundingBox(element);

      const overlaps =
        bubbleBox.right > elementBox.left &&
        bubbleBox.left < elementBox.right &&
        bubbleBox.bottom > elementBox.top &&
        bubbleBox.top < elementBox.bottom;

      if (!overlaps) {
        continue;
      }

      const overlapLeft = bubbleBox.right - elementBox.left;
      const overlapRight = elementBox.right - bubbleBox.left;
      const overlapTop = bubbleBox.bottom - elementBox.top;
      const overlapBottom = elementBox.bottom - bubbleBox.top;

      const overlapX = Math.min(overlapLeft, overlapRight);
      const overlapY = Math.min(overlapTop, overlapBottom);

      if (overlapX < overlapY) {
        if (bubble.x < elementBox.left) {
          bubble.x -= overlapX;
        } else {
          bubble.x += overlapX;
        }
      } else {
        if (bubble.y < elementBox.top) {
          bubble.y -= overlapY;
        } else {
          bubble.y += overlapY;
        }
      }

      element.hitCounts++;
    }

    this.removeDestroyedElements(scene);
  }

  private isBubbleOutOfBounds(bubble: Bubble, scene: Scene): boolean {
    return (
      bubble.x + bubble.radius < 0 ||
      bubble.x - bubble.radius > scene.width ||
      bubble.y + bubble.radius < 0 ||
      bubble.y - bubble.radius > scene.height
    );
  }

  private removeDestroyedElements(scene: Scene): void {
    scene.elements = scene.elements.filter(element => element.hitCounts < element.maxCounts);
  }
}
