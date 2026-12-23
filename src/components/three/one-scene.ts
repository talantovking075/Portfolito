import {
  Color,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  WebGLRenderer,
  ACESFilmicToneMapping,
} from "three";
import { ONE_HEIGHT, ONE_POINTS } from "@/lib/one-shape";

/** Canvas height ÷ sculpture height. Must match `.hero-canvas` in globals.css. */
const CANVAS_RATIO = 1.5;
const FOV = 24;
const DEPTH = 0.1;
const SLOW_AFTER = 10;
const SLOW_FRAME_MS = 70;

export interface OneScene {
  point(x: number, y: number): void;
  scroll(progress: number): void;
  setRunning(running: boolean): void;
  resize(): void;
  dispose(): void;
}

function onePlate(widthScale: number) {
  const shape = new Shape();
  ONE_POINTS.forEach(([x, y], i) => {
    const px = ((x - 22) / ONE_HEIGHT) * widthScale;
    const py = (50 - y) / ONE_HEIGHT;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  });
  shape.closePath();
  const geometry = new ExtrudeGeometry(shape, {
    depth: DEPTH,
    bevelEnabled: true,
    bevelSize: 0.008,
    bevelThickness: 0.008,
    bevelSegments: 3,
  });
  geometry.translate(0, 0, -DEPTH / 2);
  return geometry;
}

/** A dark studio with a few strip lights, so the metal has something to reflect. */
function studioEnvironment(renderer: WebGLRenderer) {
  const studio = new Scene();
  studio.background = new Color(0x1a1e1b);
  const plane = new PlaneGeometry(1, 1);
  // The front plate reflects the area to the camera's left, so the key lights sit
  // there: a wide warm fill for body colour and a narrow strip that slides across
  // the metal as the sculpture turns. The right side stays dim to keep the edges dark.
  const lights: Array<[position: [number, number, number], size: [number, number], color: number, power: number]> = [
    [[-3.4, 0.4, 3.6], [3.6, 7], 0xfff0d2, 1.05],
    [[-3.75, 0.2, 3.3], [0.34, 7], 0xffffff, 20],
    [[-4.2, 3.4, 2], [1.4, 2.2], 0xffffff, 6],
    [[0, 5, 1], [7, 1.2], 0xfff8ea, 5],
    [[3.6, 0, -3.4], [2.6, 6], 0xfff4e0, 0.8],
    [[4.6, 2.5, 1.2], [0.4, 4], 0xffffff, 5],
  ];
  const materials = lights.map(([position, size, color, power]) => {
    const material = new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: 2 });
    const mesh = new Mesh(plane, material);
    mesh.position.set(...position);
    mesh.scale.set(size[0], size[1], 1);
    mesh.lookAt(0, 0, 0);
    mesh.rotateZ(0.32);
    studio.add(mesh);
    return material;
  });
  const generator = new PMREMGenerator(renderer);
  const target = generator.fromScene(studio, 0.035);
  generator.dispose();
  plane.dispose();
  materials.forEach((material) => material.dispose());
  return target;
}

/**
 * Builds the hero sculpture. Rejects when WebGL is missing or would run on the
 * CPU; the caller then keeps the flat mark.
 */
export async function createOneScene(
  canvas: HTMLCanvasElement,
  options: { animate: boolean; onReady: () => void },
): Promise<OneScene> {
  let { animate } = options;
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: true,
  });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new Scene();
  const environment = studioEnvironment(renderer);
  scene.environment = environment.texture;

  const camera = new PerspectiveCamera(FOV, 1, 0.1, 20);
  camera.position.z = CANVAS_RATIO / 2 / Math.tan(MathUtils.degToRad(FOV / 2));

  // The flat mark is stretched to the slot, so match its proportions here.
  const slot = canvas.parentElement!.querySelector<SVGElement>(".hero-one-flat")!;
  const ratio = slot.clientWidth / slot.clientHeight || 0.44;
  const geometry = onePlate(ratio / 0.44);

  const gold = new MeshStandardMaterial({ color: 0xcf9f45, metalness: 1, roughness: 0.17 });
  const emerald = new MeshStandardMaterial({ color: 0x04704d, metalness: 0.95, roughness: 0.2 });
  const front = new Mesh(geometry, gold);
  const back = new Mesh(geometry, emerald);
  const sculpture = new Group();
  sculpture.add(front, back);
  scene.add(sculpture);

  const REST = { x: 0.05, y: -0.36 };
  const target = { x: 0, y: 0, scroll: 0 };
  const now = { x: 0, y: 0, scroll: 0, intro: animate ? 0 : 1 };
  let frame = 0;
  let last = 0;
  const trial = { frames: 0, time: 0 };

  // At intro = 0 the sculpture faces the camera and lines up with the flat mark it
  // replaces; from there it turns and its two plates come apart.
  const draw = (time: number) => {
    const delta = Math.min(0.1, (time - last) / 1000 || 0.016);
    last = time;
    const ease = animate ? 1 - Math.exp(-delta * 5) : 1;
    now.x += (target.x - now.x) * ease;
    now.y += (target.y - now.y) * ease;
    now.scroll += (target.scroll - now.scroll) * ease;
    now.intro += (1 - now.intro) * (animate ? 1 - Math.exp(-delta * 2.2) : 1);

    const sway = animate ? Math.sin(time / 1900) * 0.05 : 0;
    const gap = 0.055 + now.intro * 0.03 + now.scroll * 0.3 + Math.abs(now.y) * 0.03;
    front.position.z = gap;
    // Set off up and to the right, like the back plate of the flat mark.
    back.position.set(0.06 * now.intro + 0.05, 0.045, -gap);
    sculpture.rotation.y = (REST.y + sway + now.y * 0.36) * now.intro - now.scroll * 0.5;
    sculpture.rotation.x = (REST.x + now.x * 0.14) * now.intro;
    renderer.render(scene, camera);
  };
  const loop = (time: number) => {
    // Judge the device by its first frames; if it cannot keep up, settle on a still.
    if (trial.frames < SLOW_AFTER) {
      if (trial.frames > 0) trial.time += time - last;
      trial.frames++;
    } else if (trial.time / (SLOW_AFTER - 1) > SLOW_FRAME_MS) {
      animate = false;
      draw(time);
      return;
    }
    draw(time);
    frame = requestAnimationFrame(loop);
  };

  const resize = () => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.5 : 2));
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    draw(performance.now());
  };
  // Compiles in parallel where the driver allows it, so the page stays responsive.
  await renderer.compileAsync(scene, camera);
  resize();
  options.onReady();

  return {
    point: (x, y) => {
      target.y = x;
      target.x = y;
    },
    scroll: (progress) => {
      target.scroll = progress;
    },
    setRunning: (running) => {
      cancelAnimationFrame(frame);
      if (running && animate) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    },
    resize,
    dispose: () => {
      cancelAnimationFrame(frame);
      geometry.dispose();
      gold.dispose();
      emerald.dispose();
      environment.dispose();
      renderer.dispose();
    },
  };
}
