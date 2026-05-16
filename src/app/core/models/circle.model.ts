import { BaseGeometry2D } from "./base-geometry2d.model";

/**
 * Defines the properties for a circle geometry element.
 */
export interface Circle extends BaseGeometry2D {
  /** Radius of the circle */
  radius: number;
}
