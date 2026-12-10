// The hero's 3D scene: a cross of iridescent pearls inside a silver halo, a crescent moon and
// drifting sparkles. Drag to turn it; it leans toward the pointer, rests when off screen, and
// holds still when motion is paused (OS setting or the nav's "Pause motion").
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Clock,
  Color,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { onMotionChange } from "../lib/motion";

function sparkTexture(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  if (g) {
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,230,240,1)");
    grd.addColorStop(0.15, "rgba(240,170,200,.6)");
    grd.addColorStop(1, "rgba(240,170,200,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    g.fillStyle = "rgba(255,235,243,.95)";
    g.beginPath();
    g.moveTo(32, 2);
    g.quadraticCurveTo(34, 30, 62, 32);
    g.quadraticCurveTo(34, 34, 32, 62);
    g.quadraticCurveTo(30, 34, 2, 32);
    g.quadraticCurveTo(30, 30, 32, 2);
    g.fill();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

export function mountPearlCross(stage: HTMLElement, opts: { paused?: boolean } = {}): void {
  let paused = opts.paused ?? false;

  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  stage.append(renderer.domElement);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  room.dispose();
  pmrem.dispose();

  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 14);

  const rig = new Group(); // placed beside the words
  const spin = new Group(); // turned by the pointer
  rig.add(spin);
  scene.add(rig);

  const pearl = new MeshPhysicalMaterial({
    color: 0xf7e9ee,
    roughness: 0.18,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    iridescence: 1,
    iridescenceIOR: 1.6,
    iridescenceThicknessRange: [180, 620],
    sheen: 0.6,
    sheenColor: new Color(0xe39ab4),
  });
  const ball = new SphereGeometry(0.34, 40, 28);
  const cross = new Group();
  const bead = (x: number, y: number): void => {
    const m = new Mesh(ball, pearl);
    m.position.set(x, y, 0);
    cross.add(m);
  };
  for (let i = 0; i < 9; i++) bead(0, 2.3 - i * 0.74);
  for (const x of [-1.48, -0.74, 0.74, 1.48]) bead(x, 1.06);
  const jewel = new Mesh(
    new OctahedronGeometry(0.42, 0),
    new MeshPhysicalMaterial({
      color: 0xd9668f,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.6,
      thickness: 0.8,
      ior: 1.7,
      clearcoat: 1,
    }),
  );
  jewel.position.set(0, 1.06, 0.5);
  cross.add(jewel);
  spin.add(cross);

  const silver = new MeshStandardMaterial({ color: 0xd9d0d5, metalness: 1, roughness: 0.22 });
  const halo = new Mesh(new TorusGeometry(3.3, 0.035, 16, 160), silver);
  halo.rotation.x = 1.15;
  spin.add(halo);
  const halo2 = new Mesh(new TorusGeometry(3.9, 0.018, 12, 160), silver);
  halo2.rotation.set(1.3, 0.4, 0);
  spin.add(halo2);

  // a crescent moon: two arcs extruded, with a soft bevel
  const moonShape = new Shape();
  moonShape.absarc(0, 0, 0.7, Math.PI * 0.5, Math.PI * 1.5, false);
  moonShape.absarc(0.28, 0, 0.6, Math.PI * 1.5, Math.PI * 0.5, true);
  const moon = new Mesh(
    new ExtrudeGeometry(moonShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 4,
      curveSegments: 40,
    }),
    silver,
  );
  moon.position.set(-2.9, 2.5, -0.8);
  rig.add(moon);

  // sparkles drifting around the cross
  const N = 140;
  const pos = new Float32Array(N * 3);
  const seeds = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const r = 2.2 + Math.random() * 4.5;
    const a = Math.random() * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 7;
    pos[i * 3 + 2] = Math.sin(a) * r * 0.6;
    seeds[i] = Math.random() * 10;
  }
  const pg = new BufferGeometry();
  const posAttr = new BufferAttribute(pos, 3);
  pg.setAttribute("position", posAttr);
  const sparkMat = new PointsMaterial({
    size: 0.32,
    map: sparkTexture(),
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    color: 0xffd6e5,
  });
  rig.add(new Points(pg, sparkMat));

  const key = new PointLight(0xe39ab4, 30, 30);
  key.position.set(-4, 2, 5);
  scene.add(key);
  const rim = new PointLight(0xb8c4ff, 14, 30);
  rim.position.set(5, -3, 2);
  scene.add(rim);

  const draw = (): void => renderer.render(scene, camera);

  // layout: beside the words on wide screens, above them on phones
  const size = (): void => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const wide = innerWidth >= 760;
    rig.position.set(wide ? 3.9 : 0, wide ? 0.75 : 0.45, 0);
    rig.scale.setScalar(wide ? 0.8 : 1.05);
    if (paused) draw();
  };
  new ResizeObserver(size).observe(stage);
  size();

  // pointer: drag to turn, otherwise lean toward it
  let vx = 0.004;
  let vy = 0;
  let drag = false;
  let lx = 0;
  let ly = 0;
  let tx = 0;
  let ty = 0;
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (e) => {
    drag = true;
    lx = e.clientX;
    ly = e.clientY;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", (e) => {
    if (!drag) return;
    vx = (e.clientX - lx) * 0.004;
    vy = (e.clientY - ly) * 0.004;
    lx = e.clientX;
    ly = e.clientY;
    if (paused) {
      spin.rotation.y += vx;
      spin.rotation.x = MathUtils.clamp(spin.rotation.x + vy, -0.6, 0.6);
      draw();
    }
  });
  const end = (): void => {
    drag = false;
  };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
  addEventListener(
    "pointermove",
    (e) => {
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
    },
    { passive: true },
  );

  // scene time only moves while the loop runs, so nothing jumps after a pause or a scroll away;
  // per-frame steps are scaled by the frame time, so 120 Hz screens move at the same speed
  const clock = new Clock(false);
  let t = 0;
  let raf = 0;
  let onScreen = true;

  const frame = (dt = 1 / 60): void => {
    const k = dt * 60;
    t += dt;
    spin.rotation.y += vx * k;
    spin.rotation.x = MathUtils.clamp(spin.rotation.x + vy * k, -0.6, 0.6);
    if (!drag) {
      vx += (0.004 - vx) * 0.03 * k;
      vy *= Math.pow(0.9, k);
      spin.rotation.x *= Math.pow(0.98, k);
    }
    rig.rotation.y += (tx * 0.35 - rig.rotation.y) * Math.min(1, 0.05 * k);
    rig.rotation.x += (ty * 0.2 - rig.rotation.x) * Math.min(1, 0.05 * k);
    cross.position.y = Math.sin(t * 0.8) * 0.12;
    jewel.rotation.y = t * 0.9;
    moon.rotation.z = Math.sin(t * 0.5) * 0.2;
    halo.rotation.z = t * 0.15;
    for (let i = 0; i < N; i++) {
      const yi = i * 3 + 1;
      let y = (pos[yi] ?? 0) + (0.004 + Math.sin(t + (seeds[i] ?? 0)) * 0.002) * k;
      if (y > 3.6) y = -3.6;
      pos[yi] = y;
    }
    posAttr.needsUpdate = true;
    sparkMat.opacity = 0.75 + Math.sin(t * 2) * 0.2;
    draw();
  };

  let lost = false;
  const canRun = (): boolean => onScreen && !paused && !document.hidden && !lost;
  const loop = (): void => {
    cancelAnimationFrame(raf);
    clock.start(); // forget the time spent stopped
    const tick = (): void => {
      if (!canRun()) return;
      frame(Math.min(clock.getDelta(), 0.1));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };

  new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)?.isIntersecting ?? true;
    if (canRun()) loop();
  }).observe(stage);
  document.addEventListener("visibilitychange", () => {
    if (canRun()) loop();
  });
  onMotionChange((p) => {
    paused = p;
    if (paused) cancelAnimationFrame(raf);
    else if (canRun()) loop();
  });

  // if the GPU drops the context, show the drawn cross again instead of a blank canvas
  const hero = stage.closest(".hero");
  el.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    lost = true;
    cancelAnimationFrame(raf);
    hero?.classList.remove("is-3d");
  });
  el.addEventListener("webglcontextrestored", () => {
    lost = false;
    hero?.classList.add("is-3d");
    if (canRun()) loop();
    else draw();
  });

  frame(0); // the first picture now; the observer starts the loop when motion is allowed
  hero?.classList.add("is-3d");
}
