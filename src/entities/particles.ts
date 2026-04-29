import * as THREE from "three";
import { CONFIG } from "@config/index";

export interface ParticleData {
  curve: THREE.CatmullRomCurve3;
  t: number;
  speed: number;
}

export class Particles {
  private particles: ParticleData[] = [];
  private instancedMesh!: THREE.InstancedMesh;
  private dummy = new THREE.Object3D();

  constructor(scene: THREE.Scene, curves: THREE.CatmullRomCurve3[]) {
    this.init(scene, curves);
  }

  private init(scene: THREE.Scene, curves: THREE.CatmullRomCurve3[]) {
    const { count, radius, color, speedBase, speedVariance } = CONFIG.particles;
    
    const geometry = new THREE.SphereGeometry(radius, 8, 8);
    const material = new THREE.MeshBasicMaterial({ color });
    
    this.instancedMesh = new THREE.InstancedMesh(geometry, material, count);

    for (let i = 0; i < count; i++) {
      const curve = curves[Math.floor(Math.random() * curves.length)];

      this.particles.push({
        curve,
        t: Math.random(),
        speed: speedBase + Math.random() * speedVariance,
      });

      // Initial placement
      this.dummy.position.copy(curve.getPointAt(this.particles[i].t));
      this.dummy.updateMatrix();
      this.instancedMesh.setMatrixAt(i, this.dummy.matrix);
    }
    
    this.instancedMesh.instanceMatrix.needsUpdate = true;
    scene.add(this.instancedMesh);
  }

  public update() {
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.t += p.speed;
      if (p.t > 1) p.t = 0;
      
      this.dummy.position.copy(p.curve.getPointAt(p.t));
      this.dummy.updateMatrix();
      this.instancedMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.instancedMesh.instanceMatrix.needsUpdate = true;
  }
}
