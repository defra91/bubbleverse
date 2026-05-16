import { Injectable } from "@angular/core";
import { Scene } from "../models/scene.model";
import { Bubble } from "../models/bubble.model";
import { SceneElement } from "../models/scene-element.model";

@Injectable({
  providedIn: 'root',
})
export class CanvasRendererService {
  private ctx!: CanvasRenderingContext2D;
  private readonly backgroundColor = '#333333';

  public init(ctx: CanvasRenderingContext2D): void {
    this.ctx = ctx;
    this.renderBackground();
  }

  public render(scene: Scene): void {
    if (!this.ctx) {
      console.error('Canvas context not initialized!');
      return;
    }

    this.clear();
    scene.elements.forEach(element => this.drawSceneElement(element));
    scene.bubbles.forEach(bubble => this.drawBubble(bubble));
  }

  public clear(): void {
    if (!this.ctx) {
      console.error('Canvas context not initialized!');
      return;
    }

    this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
    this.renderBackground();
  }

  private renderBackground() {
    if (!this.ctx) {
      console.error('Canvas context not initialized!');
      return;
    }

    this.ctx.fillStyle = this.backgroundColor;
    this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
  }

  private drawBubble(bubble: Bubble): void {
    if (!this.ctx) {
      console.error('Canvas context not initialized!');
      return;
    }

    this.ctx.beginPath();
    this.ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
    this.ctx.fillStyle = bubble.color;
    this.ctx.fill();
    this.ctx.strokeStyle = bubble.borderColor;
    this.ctx.stroke();
  }

  private drawSceneElement(element: SceneElement): void {
    if (!this.ctx) {
      console.error('Canvas context not initialized!');
      return;
    }

    this.ctx.save();

    this.ctx.beginPath();
    this.ctx.rect(element.x, element.y, element.width, element.height);
    this.ctx.fillStyle = element.color;
    this.ctx.fill();
    this.ctx.strokeStyle = element.borderColor;
    this.ctx.stroke();

    if (element.maxCounts !== Infinity) {
      const centerX = element.x + element.width / 2;
      const centerY = element.y + element.height / 2;

      this.ctx.fillStyle = element.borderColor;
      this.ctx.font = 'bold 14px sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText(String(element.maxCounts - element.hitCounts), centerX, centerY);
    }

    this.ctx.restore();
  }
}
