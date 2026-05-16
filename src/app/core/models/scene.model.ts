import { Bubble } from "./bubble.model";
import { SceneElement } from "./scene-element.model";

/**
 * Represents the state of the scene, including all the bubbles and the time elapsed since the last update.
 */
export interface Scene {
  /** Array of bubbles currently in the scene */
  bubbles: Bubble[];

  /**
   * Array of scene elements, which can include static objects or obstacles in the scene.
   * These elements can interact with the bubbles, affecting their movement and behavior.
   */
  elements: SceneElement[];

  /** Time elapsed since the last update, in seconds */
  deltaTime: number;

  /**
   * Width of the scene, used for boundary calculations and rendering.
   */
  width: number;

  /**
   * Height of the scene, used for boundary calculations and rendering.
   */
  height: number;
}
