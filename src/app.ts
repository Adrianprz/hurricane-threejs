import * as THREE from "three";
import SimplexNoise from "simplex-noise";
import { SceneManager } from "@core/scene-manager";
import { Hurricane } from "@entities/hurricane";
import { Particles } from "@entities/particles";
import { Trails } from "@entities/trails";

export class App {
  private sceneManager: SceneManager;
  private hurricane: Hurricane;
  private particles: Particles;
  private trails: Trails | null = null;

  private clock: THREE.Clock;
  private introProgress: number = -0.1;
  private trailsActivated: boolean = false;
  private animationFrameId: number | null = null;

  constructor() {
    this.sceneManager = new SceneManager();
    const simplex = new SimplexNoise();

    this.hurricane = new Hurricane(this.sceneManager.scene, simplex);
    this.particles = new Particles(
      this.sceneManager.scene,
      this.hurricane.curves,
    );

    this.clock = new THREE.Clock();

    this.animate = this.animate.bind(this);
    this.animate();
  }

  private animate() {
    this.animationFrameId = requestAnimationFrame(this.animate);

    const time = this.clock.getElapsedTime();

    this.sceneManager.update();

    this.introProgress += 0.01;

    const eased = 1 - Math.pow(1 - this.introProgress, 3);

    this.hurricane.update(eased);

    // Delay trail initialization and smoothly fade them in

    if (!this.trailsActivated && eased > 0.25) {
      this.trails = new Trails(this.hurricane.curves, this.hurricane.group);
      this.trailsActivated = true;
    }

    if (this.trailsActivated && this.trails) {
      const fadeIn = Math.min(1, (eased - 0.25) * 3);
      this.trails.update(time, fadeIn);
    }

    this.particles.update();

    this.sceneManager.render();
  }

  public dispose() {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
    this.sceneManager.dispose();
  }
}
