/**
 * Utility class for color-related operations,
 * such as generating random colors and determining contrasting colors.
 */
export class ColorUtils {
  private static readonly contrastThreshold: number = 128;
  private static readonly darkColor: string = '#000000';
  private static readonly lightColor: string = '#FFFFFF';

  /**
   * Generates a random color in hexadecimal format.
   * @returns A random color string in the format "#RRGGBB"
   */
  public static getRandomColor(): string {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return this.fromRgbToHex(r, g, b);
  }

  /**
   * Determines whether a color is light or dark and returns a contrasting color (either black or white).
   * @param colorHex Hexadecimal color string in the format "#RRGGBB"
   * @returns Hexadecimal color string of the contrasting color (either black or white)
   */
  public static getConstrastColor(colorHex: string): string {
    const { r, g, b } = this.fromHexToRgb(colorHex);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= this.contrastThreshold ? this.darkColor : this.lightColor;
  }

  /**
   * Converts a hexadecimal color string to an RGB object.
   * @param hex Hexadecimal color string in the format "#RRGGBB"
   * @returns An object containing the red, green, and blue components of the color
   */
  public static fromHexToRgb(hex: string): { r: number; g: number; b: number } {
    const bigint = parseInt(hex.replace('#', ''), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return { r, g, b };
  }

  /**
   * Converts RGB color values to a hexadecimal color string.
   * @param r Red component (0-255)
   * @param g Green component (0-255)
   * @param b Blue component (0-255)
   * @returns Hexadecimal color string in the format "#RRGGBB"
   */
  public static fromRgbToHex(r: number, g: number, b: number): string {
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
}
