import { AfterViewInit, Component, ElementRef, inject, OnDestroy, ViewChild } from '@angular/core';
import { CanvasRendererService } from './core/services/canvas-renderer.service';
import { SceneService } from './core/services/scene.service';
import { BubbleGeneratorService } from './core/services/bubble-generator.service';
import { SceneElementGeneratorService } from './core/services/scene-element-generator.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements AfterViewInit, OnDestroy {
  private readonly canvasRendererService = inject(CanvasRendererService);
  private readonly sceneService = inject(SceneService);
  private readonly bubbleGeneratorService = inject(BubbleGeneratorService);
  private readonly sceneElementGeneratorService = inject(SceneElementGeneratorService);

  private animationFrameId: number | null = null;
  private lastTime = performance.now();

  /**
   * References to the main container element.
   */
  @ViewChild('mainContainer', { static: true })
  protected mainContainer!: ElementRef<HTMLDivElement>;

  /**
   * References to the main canvas element.
   */
  @ViewChild('mainCanvas', { static: true })
  protected mainCanvas!: ElementRef<HTMLCanvasElement>;

  public ngAfterViewInit(): void {
    this.setCanvasSize();
    this.canvasRendererService.init(this.mainCanvas.nativeElement.getContext('2d')!);

    this.startGameLoop();

    const bounds = this.sceneElementGeneratorService.generateSceneBounds(this.sceneService.getSceneSnapshot());
    bounds.forEach(element => this.sceneService.addElement(element));

    const initialElements = this.sceneElementGeneratorService.generateRandomElements(15, this.sceneService.getSceneSnapshot());
    initialElements.forEach(element => this.sceneService.addElement(element));
  }

  public ngOnDestroy(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  public spawnBubble(): void {
    const newBubble = this.bubbleGeneratorService.generateRandomBubbles(1, this.sceneService.getSceneSnapshot())[0];
    this.sceneService.addBubble(newBubble);
  }

  private startGameLoop(): void {
    const loop = (currentTime: number) => {
      const deltaTime = (currentTime - this.lastTime) / 1000;
      this.lastTime = currentTime;

      this.sceneService.updateScene(deltaTime);

      const scene = this.sceneService.getSceneSnapshot();
      this.canvasRendererService.render(scene);

      this.animationFrameId = requestAnimationFrame(loop);
    };
    this.animationFrameId = requestAnimationFrame(loop);
  }

  private setCanvasSize(): void {
    if (!this.mainContainer || !this.mainCanvas) {
      console.error('Main container or main canvas not found!');
      return;
    }

    const mainContainerWidth = this.mainContainer.nativeElement.clientWidth;
    const mainContainerHeight = this.mainContainer.nativeElement.clientHeight;

    this.mainCanvas.nativeElement.width = mainContainerWidth;
    this.mainCanvas.nativeElement.height = mainContainerHeight;

    this.sceneService.setSceneSize(mainContainerWidth, mainContainerHeight);
  }
}
