import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  let fixture: import('@angular/core/testing').ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    fixture.detectChanges();
  });

  it('should create the app', () => {
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the main container and canvas', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.main-container')).toBeTruthy();
    expect(compiled.querySelector('canvas')).toBeTruthy();
  });

  it('should size the canvas from container dimensions', () => {
    const app = fixture.componentInstance;
    const mainContainer = app.mainContainer;
    const mainCanvas = app.mainCanvas;

    Object.defineProperty(mainContainer, 'clientWidth', {
      configurable: true,
      get: () => 640,
    });
    Object.defineProperty(mainContainer, 'clientHeight', {
      configurable: true,
      get: () => 360,
    });

    app.ngAfterViewInit();

    expect(mainCanvas.width).toBe(640);
    expect(mainCanvas.height).toBe(360);
  });
});
