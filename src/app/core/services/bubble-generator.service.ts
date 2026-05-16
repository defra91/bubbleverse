import { Injectable } from "@angular/core";
import { Bubble } from "../models/bubble.model";
import { ColorUtils } from "../utils/color-utils";
import { MathUtils } from "../utils/math-utils";
import { BubbleUtils } from "../utils/bubble-utils";
import { Scene } from "../models/scene.model";
import { SceneElement } from "../models/scene-element.model";

/**
 * Service responsible for generating random bubbles with random properties such as position, size, color, speed, and direction.
 */
@Injectable({
  providedIn: 'root',
})
export class BubbleGeneratorService {
  /**
   * Generates an array of random bubbles based on the specified count.
   * @param count The number of random bubbles to generate.
   * @param scene The scene object, used to constrain bubble positions.
   * @returns An array of randomly generated Bubble objects.
   */
  public generateRandomBubbles(count: number, scene: Scene): Bubble[] {
    const bubbles: Bubble[] = [];

    for (let i = 0; i < count; i++) {
      bubbles.push(BubbleGeneratorService.generateRandomBubble(scene, bubbles));
    }

    return bubbles;
  }

  private static generateRandomBubble(
    scene: Scene,
    otherBubbles: Bubble[] = []): Bubble {

    const radius = MathUtils.generateRandomNumber(10, 30);
    const color = ColorUtils.getRandomColor();
    const borderColor = ColorUtils.getConstrastColor(color);
    const speed = MathUtils.generateRandomNumber(300, 600);
    const direction = MathUtils.generateRandomNumber(0, 2 * Math.PI);

    const maxAttempts = 200;
    let attempt = 0;

    let position = BubbleGeneratorService.randomBubblePosition(scene.width, scene.height, radius);
    const bubble: Bubble = {
      radius,
      x: position.x,
      y: position.y,
      color,
      borderColor,
      speed,
      direction,
    };

    while (attempt < maxAttempts) {
      const overlapsBubbles = otherBubbles.some(b => BubbleUtils.isOverlapping(bubble, b));
      const overlapsElements = scene.elements.some(e => BubbleGeneratorService.isBubbleOverlappingElement(bubble, e));

      if (!overlapsBubbles && !overlapsElements) {
        return bubble;
      }

      position = BubbleGeneratorService.randomBubblePosition(scene.width, scene.height, radius);
      bubble.x = position.x;
      bubble.y = position.y;
      attempt++;
    }

    return bubble;
  }

  private static randomBubblePosition(sceneWidth: number, sceneHeight: number, radius: number) {
    const minX = radius;
    const maxX = sceneWidth - radius;
    const minY = radius;
    const maxY = sceneHeight - radius;

    return {
      x: MathUtils.generateRandomNumber(minX, maxX),
      y: MathUtils.generateRandomNumber(minY, maxY),
    };
  }

  private static isBubbleOverlappingElement(bubble: Bubble, element: SceneElement): boolean {
    const elementLeft = element.x;
    const elementRight = element.x + element.width;
    const elementTop = element.y;
    const elementBottom = element.y + element.height;

    const closestX = Math.max(elementLeft, Math.min(bubble.x, elementRight));
    const closestY = Math.max(elementTop, Math.min(bubble.y, elementBottom));

    const dx = bubble.x - closestX;
    const dy = bubble.y - closestY;

    return dx * dx + dy * dy < bubble.radius * bubble.radius;
  }
}
