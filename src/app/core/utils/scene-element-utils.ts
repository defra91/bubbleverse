import { SceneElement } from "../models/scene-element.model";

/**
 * Utility class for operations related to scene elements,
 * such as calculating bounding boxes and checking for overlaps.
 */
export class SceneElementUtils {
  /**
   * Calculates the bounding box of a scene element,
   * which is used for collision detection and rendering.
   * @param element The scene element for which to calculate the bounding box.
   * @returns An object representing the bounding box of the element, with properties for the left, right, top, and bottom edges.
   */
  public static getBoundingBox(element: SceneElement): { left: number; right: number; top: number; bottom: number } {
    return {
      left: element.x,
      right: element.x + element.width,
      top: element.y,
      bottom: element.y + element.height,
    };
  }

  /**
   * Determines if two scene elements are overlapping by comparing their bounding boxes.
   * @param element1 The first scene element to compare.
   * @param element2 The second scene element to compare.
   * @returns True if the elements are overlapping, false otherwise.
   */
  public static isOverlapping(element1: SceneElement, element2: SceneElement): boolean {
    const box1 = this.getBoundingBox(element1);
    const box2 = this.getBoundingBox(element2);

    return (
      box1.left < box2.right &&
      box1.right > box2.left &&
      box1.top < box2.bottom &&
      box1.bottom > box2.top
    );
  }
}
