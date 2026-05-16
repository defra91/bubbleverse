/**
 * Utility class for mathematical operations.
 */
export class MathUtils {
  /**
   * Generates a random number between the specified minimum and maximum values.
   * @param min The minimum value (inclusive) for the random number.
   * @param max The maximum value (exclusive) for the random number.
   * @returns A random number between the specified min and max values.
   */
  public static generateRandomNumber(min: number, max: number): number {
    return Math.random() * (max - min) + min;
  }

  /**
   * Normalizes an angle to be within the range of 0 to 2π radians.
   * @param angle The angle in radians to be normalized.
   * @returns The normalized angle in radians, constrained to the range [0, 2π).
   */
  public static normalizeAngle(angle: number): number {
    return ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  }
}
