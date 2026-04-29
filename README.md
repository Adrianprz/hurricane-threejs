# Hurricane 3D Visualization

![Hurricane 3D Preview](./wall.png)

Welcome to the **Hurricane 3D** repository. This project features an interactive, high-performance visualization of an organic energy vortex, developed using **Three.js**, **TypeScript**, and **Vite**.

Designed primarily as a high-impact visual component (e.g., a Hero Section), the application leverages post-processing effects (Bloom), procedural geometry driven by Simplex noise, and custom GLSL shaders to deliver a visually engaging experience.

---

## Tech Stack

- **3D Core:** [Three.js](https://threejs.org/)
- **Mathematics & Noise:** `simplex-noise` (utilized for organic procedural deformation)
- **Shaders:** GLSL (Native Vertex and Fragment shaders)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Language:** TypeScript
- **Styling:** Vanilla CSS (structured via BEM methodology, Custom Properties, and `rem` units)

---

## Installation & Local Development

Ensure [Node.js](https://nodejs.org/) is installed. You can use your preferred package manager (`npm`, `yarn`, or `pnpm`).

```bash
# Install dependencies
npm install  # or: yarn install | pnpm install

# Start the development server
npm run dev  # or: yarn dev | pnpm dev

# Build for production
npm run build # or: yarn build | pnpm build
```

---

## Project Architecture

The codebase is engineered for scalability, modularity, and maintainability. We utilize **absolute import aliases** (e.g., importing from `@entities/hurricane` rather than using relative paths like `../../entities/hurricane`), which are defined within both `tsconfig.json` and `vite.config.ts`.

### Directory Structure (`src/`)

- 📂 **`config/`**: **The primary entry point for visual customization.** Contains `index.ts`, which centralizes all configuration parameters (e.g., colors, speeds, particle counts). Modifications to the hurricane's appearance should begin here.
- 📂 **`core/`**: The main rendering engine.
  - `scene-manager.ts`: Encapsulates the Three.js boilerplate, including the Scene, Camera, `WebGLRenderer`, `OrbitControls`, and the `EffectComposer` required for the Bloom post-processing effect.
- 📂 **`entities/`**: The 3D actors comprising the scene.
  - `hurricane.ts`: Generates the core vortex curves utilizing `CatmullRomCurve3` and `SimplexNoise`, rendered via a custom `ShaderMaterial`.
  - `trails.ts`: Manages dynamic, thicker tubes (`TubeGeometry`) that spawn from the base and travel upwards, simulating energy bursts.
  - `particles.ts`: Controls floating particles that traverse the generated curves.
- 📂 **`shaders/`**: Contains the `.glsl` source files. These are imported as raw text by Vite to ensure proper syntax highlighting and modularity.
- 📂 **`styles/`**: The modular CSS architecture, logically separated into base styles, variables, components, and layout definitions.

- 📄 **`app.ts`**: The central orchestrator. It integrates the scene (`SceneManager`) with the entities and manages the main `requestAnimationFrame` loop.
- 📄 **`main.ts`**: The application's entry point, responsible for instantiating the `App` class.

---

## Performance Optimizations

This project has been rigorously optimized to maintain a stable 60 FPS, even on mid-range hardware:

1. **InstancedMesh Implementation:** Particles are rendered utilizing `THREE.InstancedMesh`. Rather than allocating 200 distinct objects and geometries—which would result in 200 separate draw calls—a single transformation matrix array is dispatched to the GPU. This reduces the particle rendering overhead to a **single draw call**.
2. **Material Instance Sharing:** The multiple curves comprising the hurricane share a single `THREE.ShaderMaterial` instance. This approach significantly reduces RAM consumption and WebGL shader compilation time.
3. **Memory Management (Garbage Collection):** Proper `dispose()` methods are implemented within `app.ts` and `scene-manager.ts`. These methods ensure that event listeners are removed and the Three.js renderer is properly deallocated when the application is unmounted. This is particularly crucial for future integration into Single Page Application (SPA) frameworks such as React or Vue.
4. **Pixel Ratio Clamping:** The device `pixelRatio` is capped at a maximum of 2 (`Math.min(window.devicePixelRatio, 2)`). This prevents severe performance degradation on high-density displays (e.g., Retina or 4K monitors).
5. **GPU Hardware Preference:** The WebGL renderer is initialized with `powerPreference: "high-performance"`, explicitly requesting the browser to utilize the dedicated GPU on systems with dual graphics hardware.

---

## Visual Configuration (For Tech Artists & Developers)

The visual aesthetics of the scene are highly parameterizable. By modifying `src/config/index.ts`, you can easily adjust the following aspects:

- **Colors:** Update the `color` properties (using numeric hex format, e.g., `0xff8a33`).
- **Entity Counts:** Adjust `lineCount` for the vortex, or `count` for trails and particles. *Note: Exercise caution when increasing these values significantly, and always profile performance afterward.*
- **Kinetics:** Modify movement properties such as `speedBase` and `rotationSpeed`.
- **Organic Deformation:** Control the Perlin noise amplitude and frequency by tweaking `noiseScale` and `noiseIntensity`.

---
