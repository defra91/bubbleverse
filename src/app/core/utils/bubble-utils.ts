import { Bubble } from "../models/bubble.model";
import { SceneElement } from "../models/scene-element.model";
import { Scene } from "../models/scene.model";
import { MathUtils } from "./math-utils";
import { SceneElementUtils } from "./scene-element-utils";

/**
 * Utility class for operations related to bubbles,
 * such as calculating bounding boxes for collision detection and rendering optimizations.
 */
export class BubbleUtils {
  /**
   * Calculates the bounding box of a bubble,
   * which is used for collision detection and rendering optimizations.
   * @param bubble The bubble for which to calculate the bounding box.
   * @returns An object representing the bounding box with properties: left, right, top, and bottom.
   */
  public static getBoundingBox(bubble: Bubble): { left: number; right: number; top: number; bottom: number } {
    return {
      left: bubble.x - bubble.radius,
      right: bubble.x + bubble.radius,
      top: bubble.y - bubble.radius,
      bottom: bubble.y + bubble.radius,
    };
  }

  /**
   * Determines if two bubbles are overlapping by comparing their bounding boxes.
   * This method is used to ensure that newly generated bubbles do not overlap with existing ones.
   * @param bubble1 The first bubble to compare.
   * @param bubble2 The second bubble to compare.
   * @returns True if the bubbles are overlapping, false otherwise.
   */
  public static isOverlapping(bubble1: Bubble, bubble2: Bubble): boolean {
    const boundingBox1 = this.getBoundingBox(bubble1);
    const boundingBox2 = this.getBoundingBox(bubble2);

    return !(boundingBox1.right < boundingBox2.left ||
             boundingBox1.left > boundingBox2.right ||
             boundingBox1.bottom < boundingBox2.top ||
             boundingBox1.top > boundingBox2.bottom);
  }

  public static calcNewDirection(bubble: Bubble, scene: Scene): number {
    let direction = bubble.direction;
    const bubbleBox = this.getBoundingBox(bubble);

    // Scene elements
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

      // Penetration depth on each axis
      const overlapLeft = bubbleBox.right - elementBox.left;
      const overlapRight = elementBox.right - bubbleBox.left;
      const overlapTop = bubbleBox.bottom - elementBox.top;
      const overlapBottom = elementBox.bottom - bubbleBox.top;

      const overlapX = Math.min(overlapLeft, overlapRight);
      const overlapY = Math.min(overlapTop, overlapBottom);

      // Reflect on the axis with smaller penetration
      if (overlapX < overlapY) {
        direction = Math.PI - direction;
      } else if (overlapY < overlapX) {
        direction = -direction;
      } else {
        // Corner hit
        direction = Math.PI + direction;
      }

      break;
    }

    return MathUtils.normalizeAngle(direction);
  }

  public static overLeftScene(bubble: Bubble): boolean {
    return bubble.x - bubble.radius < 0;
  }

  public static overTopScene(bubble: Bubble): boolean {
    return bubble.y - bubble.radius < 0;
  }

  public static overRightScene(bubble: Bubble, scene: Scene): boolean {
    return bubble.x + bubble.radius > scene.width;
  }

  public static overBottomScene(bubble: Bubble, scene: Scene): boolean {
    return bubble.y + bubble.radius > scene.height;
  }

  private static isCollidingWithElementLeft(bubble: Bubble, element: SceneElement): boolean {
    const bubbleBox = BubbleUtils.getBoundingBox(bubble);
    const elementBox = SceneElementUtils.getBoundingBox(element);

    return bubbleBox.right > elementBox.left &&
           bubbleBox.left < elementBox.left &&
           bubbleBox.bottom > elementBox.top &&
           bubbleBox.top < elementBox.bottom;
  }

  private static isCollidingWithElementRight(bubble: Bubble, element: SceneElement): boolean {
    const bubbleBox = BubbleUtils.getBoundingBox(bubble);
    const elementBox = SceneElementUtils.getBoundingBox(element);

    return bubbleBox.left < elementBox.right &&
           bubbleBox.right > elementBox.right &&
           bubbleBox.bottom > elementBox.top &&
           bubbleBox.top < elementBox.bottom;
  }

  private static isCollidingWithElementTop(bubble: Bubble, element: SceneElement): boolean {
    const bubbleBox = BubbleUtils.getBoundingBox(bubble);
    const elementBox = SceneElementUtils.getBoundingBox(element);

    return bubbleBox.bottom > elementBox.top &&
           bubbleBox.top < elementBox.top &&
           bubbleBox.right > elementBox.left &&
           bubbleBox.left < elementBox.right;
  }

  private static isCollidingWithElementBottom(bubble: Bubble, element: SceneElement): boolean {
    const bubbleBox = BubbleUtils.getBoundingBox(bubble);
    const elementBox = SceneElementUtils.getBoundingBox(element);

    return bubbleBox.top < elementBox.bottom &&
           bubbleBox.bottom > elementBox.bottom &&
           bubbleBox.right > elementBox.left &&
           bubbleBox.left < elementBox.right;
  }
}
