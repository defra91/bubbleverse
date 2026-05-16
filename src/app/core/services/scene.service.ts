import { BehaviorSubject } from "rxjs";
import { Scene } from "../models/scene.model";
import { Bubble } from "../models/bubble.model";
import { inject, Injectable } from "@angular/core";
import { PhysicsService } from "./physics.service";
import { SceneElement } from "../models/scene-element.model";

/**
 * Service responsible for managing the state of the scene, ù
 * including the bubbles and the time elapsed since the last update.
 */
@Injectable({
  providedIn: 'root',
})
export class SceneService {
  private physics = inject(PhysicsService);
  private scene$ = new BehaviorSubject<Scene>(this.createEmptyScene());

  /**
   * Returns an observable of the current scene state,
   * allowing components to subscribe and react to changes in the scene.
   * @returns An observable of the current scene state.
   */
  public getScene() {
    return this.scene$.asObservable();
  }

  /**
   * Returns a snapshot of the current scene state.
   * @returns The current scene state.
   */
  public getSceneSnapshot(): Scene {
    return this.scene$.value;
  }

  public updateScene(deltaTime: number): void {
    const scene = this.scene$.value;
    scene.deltaTime = deltaTime;
    this.physics.update(scene);
    this.scene$.next(scene);
  }

  /**
   * Adds a new bubble to the scene and updates the scene state.
   * @param bubble The bubble to be added to the scene.
   */
  public addBubble(bubble: Bubble): void {
    const currentScene = this.scene$.getValue();
    currentScene.bubbles.push(bubble);
    this.scene$.next(currentScene);
  }

  /**
   * Adds a new scene element to the scene and updates the scene state.
   * @param element The scene element to be added to the scene.
   */
  public addElement(element: SceneElement): void {
    const currentScene = this.scene$.getValue();
    currentScene.elements.push(element);
    this.scene$.next(currentScene);
  }

  /**
   * Updates the size of the scene, which can be used for boundary calculations and rendering.
   * @param width The new width of the scene.
   * @param height The new height of the scene.
   */
  public setSceneSize(width: number, height: number): void {
    const currentScene = this.scene$.getValue();

    this.scene$.next({
      ...currentScene,
      width,
      height,
    });
  }

  /**
   * Retrieves the current size of the scene, including its width and height.
   * @returns An object containing the width and height of the scene.
   */
  public getSceneSize(): { width: number; height: number } {
    const currentScene = this.scene$.getValue();
    return {
      width: currentScene.width,
      height: currentScene.height,
    };
  }

  private createEmptyScene(): Scene {
    return {
      bubbles: [],
      elements: [],
      deltaTime: 0,
      width: 800, // Default width, can be updated based on canvas size
      height: 600, // Default height, can be updated based on canvas size
    };
  }
}
