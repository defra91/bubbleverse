import { BaseGeometry2D } from "./base-geometry2d.model";

export interface SceneElement extends BaseGeometry2D {
  /** The width of the scene element */
  width: number;

  /** The height of the scene element */
  height: number;

  /** The color of the scene element */
  color: string;

  /** The border color of the scene element */
  borderColor: string;

  /**
   * The number of times this scene element has been hit by bubbles.
   * This can be used to track interactions and implement behaviors.
   */
  hitCounts: number;

  /**
   * The maximum number of hits this scene element can take
   * before it is considered "destroyed" or removed from the scene.
   * This can be used to implement durability or health for the scene element.
   */
  maxCounts: number;
}
