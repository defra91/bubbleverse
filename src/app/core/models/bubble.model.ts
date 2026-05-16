import { Circle } from "./circle.model";

export interface Bubble extends Circle {
  /** Color of the bubble */
  color: string;

  /** Border color of the bubble */
  borderColor: string;

  /** The speed of the bubble. */
  speed: number;

  /** The direction of the bubble in radians. */
  direction: number;
}
