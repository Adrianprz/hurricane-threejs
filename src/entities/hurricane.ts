import * as THREE from "three";
import SimplexNoise from "simplex-noise";
import { CONFIG } from "@config/index";

import vertexShader from "@shaders/hurricane.vert.glsl?raw";
import fragmentShader from "@shaders/hurricane.frag.glsl?raw";

export class Hurricane {
  public group: THREE.Group;
  public curves: THREE.CatmullRomCurve3[];
  public materials: THREE.ShaderMaterial[];

  constructor(scene: THREE.Scene, simplex: SimplexNoise) {
    this.group = new THREE.Group();
    scene.add(this.group);

    this.curves = [];
    this.materials = [];

    this.init(simplex);
  }

  private init(simplex: SimplexNoise) {
    const { lineCount, pointsPerCurve, curveHeightStart, curveHeightEnd, color, opacity, noiseScale, noiseIntensity } = CONFIG.hurricane;
    const heightRange = curveHeightEnd - curveHeightStart;

    for (let i = 0; i < lineCount; i++) {
      const ptsBase: THREE.Vector3[] = [];
      const angleOffset = (i / lineCount) * Math.PI * 2;

      for (let j = 0; j <= 100; j++) {
        const t = j / 100;
        const y = curveHeightStart + t * heightRange;

        const d = Math.abs(y - 1.0);
        let r = 0.15 + Math.pow(d, 1.8) * 0.9;

        const theta = angleOffset + t * Math.PI * 8 + y * 0.5;

        let x = Math.cos(theta) * r;
        let z = Math.sin(theta) * r;

        const noise = simplex.noise3D(x * noiseScale, y * noiseScale, z * noiseScale) * noiseIntensity;
        x += noise * r * noiseScale;
        z += noise * r * noiseScale;

        ptsBase.push(new THREE.Vector3(x, y, z));
      }

      const curve = new THREE.CatmullRomCurve3(ptsBase);
      this.curves.push(curve);

      const pts = curve.getPoints(pointsPerCurve);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);

      const alpha: number[] = [];

      for (let k = 0; k < pts.length; k++) {
        const t = k / (pts.length - 1);
        alpha.push(Math.sin(t * Math.PI));
      }

      geo.setAttribute("aAlpha", new THREE.Float32BufferAttribute(alpha, 1));

      if (this.materials.length === 0) {
        const mat = new THREE.ShaderMaterial({
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          uniforms: {
            color: { value: new THREE.Color(color) },
            opacity: { value: opacity },
            uDrawProgress: { value: 0 },
          },
          vertexShader,
          fragmentShader,
        });
        this.materials.push(mat);
      }

      this.group.add(new THREE.Line(geo, this.materials[0]));
    }
  }

  public update(progress: number) {
    this.materials.forEach((m) => {
      m.uniforms.uDrawProgress.value = progress;
    });

    this.group.rotation.y += CONFIG.hurricane.rotationSpeed;
  }
}
