import { Injectable } from "@angular/core";
import { Scene } from "../models/scene.model";
import { ColorUtils } from "../utils/color-utils";
import { MathUtils } from "../utils/math-utils";
import { SceneElementUtils } from "../utils/scene-element-utils";
import { SceneElement } from "../models/scene-element.model";

@Injectable({
  providedIn: 'root',
})
export class SceneElementGeneratorService {

  public generateRandomElements(count: number, scene: Scene) {
    const elements: SceneElement[] = [];

    for (let i = 0; i < count; i++) {
      elements.push(this.generateRandomElement(scene, elements));
    }

    return elements;
  }

  public generateSceneBounds(scene: Scene, thickness: number = 5): SceneElement[] {
    const color = "#ffffff";

    const positions = [
      { x: 0, y: 0, width: scene.width, height: thickness }, // Top
      { x: 0, y: scene.height - thickness, width: scene.width, height: thickness }, // Bottom
      { x: 0, y: 0, width: thickness, height: scene.height }, // Left
      { x: scene.width - thickness, y: 0, width: thickness, height: scene.height }, // Right
    ];

    return positions.map(pos => ({
      x: pos.x,
      y: pos.y,
      width: pos.width,
      height: pos.height,
      color,
      borderColor: color,
      hitCounts: 0,
      maxCounts: Infinity,
    }));
  }

  /**
   * Generates a random scene element based on the current state of the scene.
   * @param scene The current state of the scene, which can be used to determine the properties of the generated element.
   * @returns A randomly generated scene element.
   */
  private generateRandomElement(scene: Scene, otherElements: SceneElement[] = []): SceneElement {
    const color: string = ColorUtils.getRandomColor();
    const borderColor: string = ColorUtils.getConstrastColor(color);

    const width = MathUtils.generateRandomNumber(50, 150);
    const height = MathUtils.generateRandomNumber(50, 150);

    let position = this.randomElementPosition(scene.width, scene.height, width, height);
    const sceneElement: SceneElement = {
      x: position.x,
      y: position.y,
      width,
      height,
      color,
      borderColor,
      hitCounts: 0,
      maxCounts: Math.round(MathUtils.generateRandomNumber(10, 27)),
    };

    // Ensure the new element does not overlap with existing elements
    while (otherElements.some(el => SceneElementUtils.isOverlapping(sceneElement, el))) {
      position = this.randomElementPosition(scene.width, scene.height, width, height);
      sceneElement.x = position.x;
      sceneElement.y = position.y;
    }

    return sceneElement;
  }

  private randomElementPosition(
    sceneWidth: number,
    sceneHeight: number,
    elementWidth: number,
    elementHeight: number) {

    const minX = 0;
    const maxX = sceneWidth - elementWidth;
    const minY = 0;
    const maxY = sceneHeight - elementHeight;

    return {
      x: MathUtils.generateRandomNumber(minX, maxX),
      y: MathUtils.generateRandomNumber(minY, maxY),
    };
  }
}
