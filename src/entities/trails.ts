import * as THREE from "three";
import { CONFIG } from "@config/index";

import vertexShader from "@shaders/trail.vert.glsl?raw";
import fragmentShader from "@shaders/trail.frag.glsl?raw";

export class Trails {
  private materials: THREE.ShaderMaterial[] = [];
  private meshes: THREE.Mesh[] = [];
  private group: THREE.Group;

  constructor(curves: THREE.CatmullRomCurve3[], group: THREE.Group) {
    this.group = group;
    this.init(curves);
  }

  private init(curves: THREE.CatmullRomCurve3[]) {
    const { count, pointsPerCurve, tubeSegments, tubeRadius, tubeRadialSegments, speedBase, speedVariance } = CONFIG.trails;

    for (let i = 0; i < count; i++) {
      const base = curves[Math.floor(Math.random() * curves.length)];
      const curve = new THREE.CatmullRomCurve3(base.getPoints(pointsPerCurve));

      const geo = new THREE.TubeGeometry(curve, tubeSegments, tubeRadius, tubeRadialSegments, false);

      const mat = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          offset: { value: Math.random() * 15 },
          speed: { value: speedBase + Math.random() * speedVariance },
          fadeIn: { value: 0 }
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(geo, mat);

      this.materials.push(mat);
      this.meshes.push(mesh);
      this.group.add(mesh);
    }
  }

  public update(time: number, fadeIn: number) {
    this.materials.forEach((m) => {
      m.uniforms.time.value = time;
      m.uniforms.fadeIn.value = fadeIn;
    });
  }
}
