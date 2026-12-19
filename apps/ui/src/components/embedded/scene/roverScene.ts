import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { Frame } from '@cyberstars/embedded-sim/live';
import { placeRocks } from '@cyberstars/embedded-sim/rover';
import type { Scenario } from '@cyberstars/embedded-sim/scenario';
import { PATH_KEEP } from '../liveRun';
import { PART_COLOR } from '../look';
import { createResolution } from '../../../pages/laniakea/scene/resolution';
import { seededRandom } from '@cyberstars/embedded-sim/random';
import { linePoints } from '@cyberstars/embedded-sim/line';
import { Ground } from '@cyberstars/embedded-sim/terrain';
import {
  WHEEL_RADIUS,
  WHEEL_WIDTH,
  beamOf,
  cameraHome,
  daylightOf,
  OVER,
  drawnHeight,
  gridMesh,
  groundHole,
  hillGrids,
  lineStrip,
  partsFor,
  toScene,
  treadCorners,
  wheelPlaces,
  yawOf,
} from './roverShape';

// The rover and Mars in 3D (#754), drawn from the simulation's frames: the
// scene never moves the rover by itself. The world's hills rise from the
// ground and its line is painted on it (#759), the rover standing on them
// tilted as the simulation has it. It draws a frame only when something
// changed (the rover, its wheels, the LED, the button, the bumper, a ping's
// beam fading, the camera, the window's size, a crash's shake), so a stopped
// run with a still camera costs nothing.
// Loaded only on an embedded lesson, with three.js (loadThree).

type Three = typeof import('three');

export interface RoverScene {
  /** The run as it stands: its last frame (null before one) and the path the map draws too */
  show: (frame: Frame | null, path: readonly { x: number; z: number }[]) => void;
  /** Puts the camera back behind the rover, as at the start of a run */
  resetCamera: () => void;
  dispose: () => void;
}

const SKY = 0xd8a47f;
/** The sky's and the sun's light on a clear day; a light sensor's dark scales both down */
const SKY_LIGHT = 1.1;
const SUN_LIGHT = 2.2;
const SAND = 0xb8714a;
const TREAD = 0x6e3b22;
const ROCK = 0x7c5446;
const BODY = 0xe7e2da;
const DARK = 0x2b2b30;
const ACCENT = 0x14b8a6;
const LED_OFF = 0x0d2a14;
const LED_ON = 0x4ade80;
const HIT = 0xef4444;
const PAINT = 0x1d1410;
/**
 * The flat ground's side, in metres, past the furthest edge a scenario's hill
 * can have, and how much of it one picture of the sand covers
 */
const GROUND_SIDE = 2600;
const SAND_TILE = 2.4;
/** How far a rover that tipped over lies on its side or its back, in radians, past its tilt */
const FALLEN = 1.1;

/** How long a ping's beam shows, fading, in ms of the page's time */
const BEAM_MS = 300;

/** How long a crash shakes the view, in ms, and how far at its start, in metres */
const SHAKE_MS = 650;
const SHAKE = 0.12;
// Asked for within half a 60 Hz frame of the last draw: drawing back to back
const SOON_MS = 8;
/** Metres the dunes stand from the rover, on the horizon */
const DUNES_FROM = 170;

/** Sand with specks, so the ground shows it moves under the rover */
function sandTexture(THREE: Three): InstanceType<Three['CanvasTexture']> {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d')!;
  g.fillStyle = '#b8714a';
  g.fillRect(0, 0, size, size);
  const random = seededRandom(7);
  for (let i = 0; i < 2600; i++) {
    const shade = random() < 0.5 ? 0 : 255;
    g.fillStyle = `rgba(${shade},${shade * 0.8},${shade * 0.6},${0.03 + random() * 0.07})`;
    const r = 0.6 + random() * 2.4;
    g.fillRect(random() * size, random() * size, r, r);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** A rock of radius 1 that never pokes past it: a lumpy ball pressed flat */
function rockGeometry(THREE: Three, seed: number) {
  const geometry = new THREE.IcosahedronGeometry(1, 1);
  const random = seededRandom(seed);
  const position = geometry.attributes.position;
  // Each corner is pulled in by its own amount, the same one wherever it repeats
  const pulls = new Map<string, number>();
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);
    const key = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
    let pull = pulls.get(key);
    if (pull === undefined) pulls.set(key, (pull = 0.72 + random() * 0.28));
    position.setXYZ(i, x * pull, y * pull * 0.62, z * pull);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function createRoverScene(
  THREE: Three,
  mount: HTMLElement,
  scenario: Scenario,
  events: { onLost: () => void },
): RoverScene {
  const coarse = matchMedia('(pointer: coarse)').matches;
  // Throws without WebGL, and the page keeps the map
  const renderer = new THREE.WebGLRenderer({ antialias: !coarse, powerPreference: 'low-power' });
  const resolution = createResolution(devicePixelRatio);
  renderer.setPixelRatio(resolution.ratio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.touchAction = 'none';
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(SKY);
  scene.fog = new THREE.Fog(SKY, 28, DUNES_FROM + 40);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 600);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.minDistance = 1.4;
  controls.maxDistance = 30;
  // Never under the ground
  controls.maxPolarAngle = Math.PI * 0.47;

  // Light: the sky and one sun, whose shadows follow the rover
  const sky = new THREE.HemisphereLight(0xffe3c8, 0x5a2e1a, SKY_LIGHT);
  scene.add(sky);
  const sun = new THREE.DirectionalLight(0xfff1de, SUN_LIGHT);
  sun.castShadow = true;
  sun.shadow.mapSize.set(coarse ? 512 : 1024, coarse ? 512 : 1024);
  const shade = sun.shadow.camera;
  shade.left = shade.bottom = -9;
  shade.right = shade.top = 9;
  shade.near = 1;
  shade.far = 40;
  sun.shadow.bias = -0.0008;
  scene.add(sun, sun.target);
  const SUN_FROM = new THREE.Vector3(-8, 14, 6);

  // The hills: a grid over each group of them, raised as the simulation's ground is
  const terrain = scenario.hills.length ? new Ground(scenario.hills) : null;
  const heightAt = (x: number, z: number) => terrain?.height(x, z) ?? 0;
  const grids = hillGrids(scenario.hills, heightAt);

  // The ground: flat where the rover drives, far beyond where it can go, and
  // open over each grid, or its flat sand would cover a hollow. The shape's
  // x and y are the ground's east and north; lying down, y becomes the
  // scene's -z. Its sand is laid by the ground's metres, as the grids' is.
  const sand = sandTexture(THREE);
  sand.repeat.set(1 / SAND_TILE, 1 / SAND_TILE);
  const textures = [sand];
  const edge = GROUND_SIDE / 2;
  const flat = new THREE.Shape()
    .moveTo(-edge, -edge)
    .lineTo(edge, -edge)
    .lineTo(edge, edge)
    .lineTo(-edge, edge)
    .closePath();
  for (const grid of grids) {
    const { west, east, south, north } = groundHole(grid);
    flat.holes.push(
      new THREE.Path()
        .moveTo(west, south)
        .lineTo(west, north)
        .lineTo(east, north)
        .lineTo(east, south)
        .closePath(),
    );
  }
  const ground = new THREE.Mesh(
    new THREE.ShapeGeometry(flat),
    new THREE.MeshLambertMaterial({ color: 0xffffff, map: sand }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  if (grids.length) {
    // Round a grid's edge it and the flat ground overlap, both flat with the
    // same sand, so whichever is drawn there looks the same. Neither is
    // pulled toward the camera to win: that covered the line and the tracks
    // on a slope seen from low
    const hillMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff, map: sand });
    for (const grid of grids) {
      const mesh = gridMesh(grid);
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(mesh.positions, 3));
      geometry.setAttribute('uv', new THREE.BufferAttribute(mesh.uv, 2));
      geometry.setIndex(new THREE.BufferAttribute(mesh.index, 1));
      geometry.computeVertexNormals();
      const hills = new THREE.Mesh(geometry, hillMaterial);
      hills.receiveShadow = true;
      scene.add(hills);
    }
  }

  // The line the line sensor follows, painted on the ground
  if (scenario.line) {
    const strip = lineStrip(
      linePoints(scenario.line),
      scenario.line.width,
      (x, z) => drawnHeight(grids, x, z) + OVER,
    );
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(strip.positions, 3));
    geometry.setIndex(strip.index);
    const paint = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial({ color: PAINT, side: THREE.DoubleSide }),
    );
    paint.renderOrder = 1;
    paint.receiveShadow = true;
    scene.add(paint);
  }

  // The horizon: dunes and boulders that stay far off whichever way the rover
  // goes, so nothing the rover could drive into is only scenery
  const horizon = new THREE.Group();
  const duneMaterial = new THREE.MeshLambertMaterial({ color: 0xa65f3b });
  const duneShape = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  const random = seededRandom(scenario.seed + 11);
  for (let i = 0; i < 26; i++) {
    const angle = (i / 26) * Math.PI * 2 + random() * 0.2;
    const dune = new THREE.Mesh(duneShape, duneMaterial);
    const from = DUNES_FROM + random() * 30;
    dune.position.set(Math.cos(angle) * from, 0, Math.sin(angle) * from);
    dune.scale.set(30 + random() * 40, 6 + random() * 12, 18 + random() * 20);
    dune.rotation.y = -angle;
    horizon.add(dune);
  }
  if (!coarse) {
    // Distant boulders, the first to go where the device is slow
    const rockMaterial = new THREE.MeshLambertMaterial({ color: ROCK, flatShading: true });
    const boulder = rockGeometry(THREE, 3);
    for (let i = 0; i < 40; i++) {
      const angle = random() * Math.PI * 2;
      const from = 90 + random() * 70;
      const mesh = new THREE.Mesh(boulder, rockMaterial);
      mesh.position.set(Math.cos(angle) * from, 0, Math.sin(angle) * from);
      mesh.scale.setScalar(1 + random() * 3);
      mesh.rotation.y = random() * 6;
      horizon.add(mesh);
    }
  }
  scene.add(horizon);

  // The scenario's rocks, exactly where and as big as the simulation has them
  const rocks = placeRocks(scenario);
  const rockShape = rockGeometry(THREE, scenario.seed);
  // White, since each rock's own colour multiplies the material's
  const lessonRockMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
  const rockMeshes = new THREE.InstancedMesh(
    rockShape,
    lessonRockMaterial,
    Math.max(rocks.length, 1),
  );
  rockMeshes.count = rocks.length;
  rockMeshes.castShadow = rockMeshes.receiveShadow = true;
  const place = new THREE.Object3D();
  const rockTurn = seededRandom(scenario.seed + 5);
  rocks.forEach((rock, i) => {
    place.position.set(...toScene(rock.x, rock.z));
    place.position.y = heightAt(rock.x, rock.z);
    place.rotation.y = rockTurn() * Math.PI * 2;
    place.scale.setScalar(rock.r);
    place.updateMatrix();
    rockMeshes.setMatrixAt(i, place.matrix);
    rockMeshes.setColorAt(i, new THREE.Color(ROCK));
  });
  scene.add(rockMeshes);

  // Where a crash happened: a ring round the rock
  const hitRing = new THREE.Mesh(
    new THREE.RingGeometry(1.08, 1.22, 48),
    new THREE.MeshBasicMaterial({ color: HIT, transparent: true, opacity: 0.9 }),
  );
  hitRing.rotation.x = -Math.PI / 2;
  hitRing.position.y = 0.01;
  hitRing.visible = false;
  scene.add(hitRing);

  // The tracks: a strip of ground under each side's wheels, along the path
  const corners = new Float32Array(PATH_KEEP * 8);
  const treadPositions = new Float32Array(PATH_KEEP * 4 * 3);
  const treadIndex: number[] = [];
  const treadGeometry = new THREE.BufferGeometry();
  treadGeometry.setAttribute('position', new THREE.BufferAttribute(treadPositions, 3));
  const treads = new THREE.Mesh(
    treadGeometry,
    new THREE.MeshBasicMaterial({
      color: TREAD,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  treads.frustumCulled = false;
  treads.renderOrder = 1;
  scene.add(treads);
  let treadPath: readonly { x: number; z: number }[] | null = null;

  // The rover, our own: a deck on six wheels, a mast with its camera head and,
  // when the lesson wires them, the LED on an antenna and the parts of #758
  const parts = partsFor(scenario.devices);
  const rover = new THREE.Group();
  const bodyMaterial = new THREE.MeshLambertMaterial({ color: BODY });
  const darkMaterial = new THREE.MeshLambertMaterial({ color: DARK });
  const accentMaterial = new THREE.MeshLambertMaterial({ color: ACCENT });
  const shadowed = (mesh: InstanceType<Three['Mesh']>) => {
    mesh.castShadow = true;
    return mesh;
  };
  const body = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 0.74), bodyMaterial));
  body.position.y = 0.3;
  const deck = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.03, 0.5), darkMaterial));
  deck.position.set(0, 0.415, 0.08);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.61, 0.04, 0.2), accentMaterial);
  stripe.position.set(0, 0.3, -0.28);
  rover.add(body, deck, stripe);

  const wheels: { side: 'left' | 'right'; mesh: InstanceType<Three['Group']> }[] = [];
  const tyre = new THREE.CylinderGeometry(WHEEL_RADIUS, WHEEL_RADIUS, WHEEL_WIDTH, 12);
  tyre.rotateZ(Math.PI / 2);
  const tyreMaterial = new THREE.MeshLambertMaterial({ color: DARK, flatShading: true });
  const hub = new THREE.BoxGeometry(WHEEL_WIDTH + 0.01, 0.05, WHEEL_RADIUS * 1.6);
  for (const spot of wheelPlaces()) {
    const wheel = new THREE.Group();
    wheel.add(shadowed(new THREE.Mesh(tyre, tyreMaterial)));
    // A bar across the hub, so a turning wheel shows it turns
    wheel.add(new THREE.Mesh(hub, accentMaterial));
    wheel.position.set(spot.x, WHEEL_RADIUS, spot.z);
    // The wheel counter's slotted disc, inside the middle wheel, turning with it
    if (spot.z === 0 && parts.includes('wheelCounters')) {
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.075, 0.075, 0.012, 10),
        new THREE.MeshLambertMaterial({ color: PART_COLOR.wheelCounterLeft, flatShading: true }),
      );
      disc.rotateZ(Math.PI / 2);
      disc.position.x = spot.side === 'left' ? WHEEL_WIDTH / 2 + 0.01 : -WHEEL_WIDTH / 2 - 0.01;
      wheel.add(disc);
    }
    rover.add(wheel);
    wheels.push({ side: spot.side, mesh: wheel });
    // Its leg up to the body
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.05), darkMaterial);
    leg.position.set(spot.x * 0.86, WHEEL_RADIUS + 0.09, spot.z);
    rover.add(leg);
  }

  const mast = shadowed(
    new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.42), darkMaterial),
  );
  mast.position.set(0.18, 0.61, -0.25);
  const head = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.09, 0.1), bodyMaterial));
  head.position.set(0.18, 0.85, -0.25);
  const eye = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.02), accentMaterial);
  eye.position.set(0.18, 0.85, -0.305);
  rover.add(mast, head, eye);

  const ledMaterial = new THREE.MeshBasicMaterial({ color: LED_OFF });
  if (parts.includes('led')) {
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.4), darkMaterial);
    antenna.position.set(-0.2, 0.62, 0.26);
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), ledMaterial);
    led.position.set(-0.2, 0.84, 0.26);
    rover.add(antenna, led);
  }

  // The rover faces -z: its front is at -HALF_LENGTH
  const partMaterial = (part: keyof typeof PART_COLOR) =>
    new THREE.MeshLambertMaterial({ color: PART_COLOR[part] });
  if (parts.includes('distanceSensor')) {
    // A board with two round eyes at the front, as an HC-SR04 has
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(0.17, 0.06, 0.015),
      partMaterial('distanceSensor'),
    );
    board.position.set(0, 0.3, -0.38);
    rover.add(board);
    for (const x of [-0.045, 0.045]) {
      const eye = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.03, 12), darkMaterial);
      eye.rotateX(Math.PI / 2);
      eye.position.set(x, 0.3, -0.4);
      rover.add(eye);
    }
  }
  const bumperMaterial = new THREE.MeshLambertMaterial({ color: DARK });
  if (parts.includes('bumper')) {
    // A bar low across the front, between the front wheels
    const bar = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.04), bumperMaterial));
    bar.position.set(0, 0.17, -0.42);
    rover.add(bar);
  }
  const buttonCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.03, 14),
    partMaterial('button'),
  );
  if (parts.includes('button')) {
    buttonCap.position.set(0.2, 0.445, 0.2);
    rover.add(buttonCap);
  }
  if (parts.includes('lightSensor')) {
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
      partMaterial('lightSensor'),
    );
    dome.position.set(-0.05, 0.43, -0.1);
    rover.add(dome);
  }
  if (parts.includes('temperatureSensor')) {
    const probe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.1, 8),
      partMaterial('temperatureSensor'),
    );
    probe.position.set(0.05, 0.48, -0.1);
    rover.add(probe);
  }
  if (parts.includes('battery')) {
    const pack = shadowed(
      new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.1), partMaterial('battery')),
    );
    pack.position.set(0, 0.46, 0.12);
    rover.add(pack);
  }
  if (parts.includes('gyro')) {
    // A small board on the deck, at the rover's middle where it turns
    const chip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.015, 0.07), partMaterial('gyro'));
    chip.position.set(-0.17, 0.435, 0.02);
    rover.add(chip);
  }
  if (parts.includes('lineSensor')) {
    // Under the nose, looking down at the ground: where its spot is
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 0.04), partMaterial('lineSensor'));
    eye.position.set(0, 0.13, -0.33);
    rover.add(eye);
  }
  // Turned to its heading first, then tilted in its own frame
  rover.rotation.order = 'YXZ';
  scene.add(rover);

  // A ping's beam: a cone from the sensor to the rock it met, and a dot where it met it
  const beamMaterial = new THREE.MeshBasicMaterial({
    color: PART_COLOR.distanceSensor,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const beamShape = new THREE.ConeGeometry(Math.tan((12 * Math.PI) / 180), 1, 24, 1, true);
  // Its tip at the origin, its length along -z: the way the rover faces
  beamShape.translate(0, -0.5, 0);
  beamShape.rotateX(Math.PI / 2);
  const beam = new THREE.Mesh(beamShape, beamMaterial);
  beam.position.y = 0.3;
  beam.visible = false;
  const hitDot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 6), beamMaterial);
  hitDot.visible = false;
  scene.add(beam, hitDot);

  // What was drawn last, so a frame that changes nothing draws nothing
  let lastSeconds = 0;
  let turnLeft = 0;
  let turnRight = 0;
  let ledGlow = -1;
  let daylight = 1;
  let crashed: number | null = null;
  let shakeFrom = 0;
  let pingSeconds = -1;
  let beamFrom = -Infinity;
  let beamHit = false;
  let bumping = false;
  let pressed = false;
  const pose = {
    x: scenario.start.x,
    z: scenario.start.z,
    heading: scenario.start.heading,
    y: heightAt(scenario.start.x, scenario.start.z),
    pitch: 0,
    roll: 0,
    tipped: false,
  };

  let rafId = 0;
  // A draw only times a frame when it was asked for right after the last one
  // ended: else the gap is the scene waiting for a change, not a slow device
  let lastDraw = 0;
  let lastDrawEnd = 0;
  let askedAt = 0;
  let destroyed = false;
  const offset = new THREE.Vector3();
  const draw = (now: number) => {
    rafId = 0;
    if (destroyed) return;
    const backToBack = lastDraw && askedAt - lastDrawEnd < SOON_MS;
    const coarser = backToBack ? resolution.frame(now - lastDraw) : null;
    lastDraw = now;
    if (coarser !== null) renderer.setPixelRatio(coarser);
    const shaking = crashed !== null && now - shakeFrom < SHAKE_MS;
    if (shaking) {
      const left = SHAKE * (1 - (now - shakeFrom) / SHAKE_MS);
      offset.set((Math.random() - 0.5) * left, (Math.random() - 0.5) * left, 0);
      camera.position.add(offset);
    }
    const fading = now - beamFrom < BEAM_MS;
    beamMaterial.opacity = fading ? 0.45 * (1 - (now - beamFrom) / BEAM_MS) : 0;
    beam.visible = fading;
    hitDot.visible = fading && beamHit;
    renderer.render(scene, camera);
    lastDrawEnd = performance.now();
    if (shaking) camera.position.sub(offset);
    if (shaking || fading) redraw();
  };
  const redraw = () => {
    if (rafId || destroyed) return;
    askedAt = performance.now();
    rafId = requestAnimationFrame(draw);
  };
  controls.addEventListener('change', redraw);

  const resize = () => {
    const width = mount.clientWidth;
    const height = mount.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    redraw();
  };
  const watcher = new ResizeObserver(resize);
  watcher.observe(mount);

  const lost = (event: Event) => {
    event.preventDefault();
    events.onLost();
  };
  renderer.domElement.addEventListener('webglcontextlost', lost);

  const placeRover = () => {
    const [x, , z] = toScene(pose.x, pose.z);
    rover.position.set(x, pose.y, z);
    rover.rotation.y = yawOf(pose.heading);
    // Nose up turns its front, -z, up; its right side, +x, down a negative turn about z
    let pitch = (pose.pitch * Math.PI) / 180;
    let roll = (-pose.roll * Math.PI) / 180;
    if (pose.tipped) {
      // Over the way it was leaning most
      if (Math.abs(pitch) > Math.abs(roll)) pitch += Math.sign(pitch) * FALLEN;
      else roll += Math.sign(roll) * FALLEN;
    }
    rover.rotation.x = pitch;
    rover.rotation.z = roll;
    sun.position.set(x + SUN_FROM.x, pose.y + SUN_FROM.y, z + SUN_FROM.z);
    sun.target.position.set(x, pose.y, z);
    horizon.position.set(x, 0, z);
  };

  const resetCamera = () => {
    const home = cameraHome(pose);
    camera.position.set(...home.position);
    controls.target.set(...home.target);
    camera.position.y += pose.y;
    controls.target.y += pose.y;
    controls.update();
    redraw();
  };

  const showTreads = (path: readonly { x: number; z: number }[]) => {
    if (path === treadPath) return false;
    treadPath = path;
    const n = treadCorners(path, corners);
    // Each side's strip: two corners a point, two triangles between two points
    for (let side = 0; side < 2; side++) {
      for (let i = 0; i < n; i++) {
        for (let edge = 0; edge < 2; edge++) {
          const c = side * n * 4 + i * 4 + edge * 2;
          const v = (side * n * 2 + i * 2 + edge) * 3;
          treadPositions[v] = corners[c];
          treadPositions[v + 1] = drawnHeight(grids, corners[c], -corners[c + 1]) + OVER;
          treadPositions[v + 2] = corners[c + 1];
        }
      }
    }
    treadIndex.length = 0;
    for (let side = 0; side < 2; side++) {
      for (let i = 0; i + 1 < n; i++) {
        const a = side * n * 2 + i * 2;
        treadIndex.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    treadGeometry.setIndex(treadIndex);
    treadGeometry.attributes.position.needsUpdate = true;
    return true;
  };

  const show: RoverScene['show'] = (frame, path) => {
    let changed = showTreads(path);
    const next = frame?.rover ?? {
      ...scenario.start,
      left: 0,
      right: 0,
      crashedInto: null,
      y: heightAt(scenario.start.x, scenario.start.z),
      pitch: 0,
      roll: 0,
      tipped: false,
    };
    const dx = toScene(next.x, next.z)[0] - toScene(pose.x, pose.z)[0];
    const dz = toScene(next.x, next.z)[2] - toScene(pose.x, pose.z)[2];
    const dy = next.y - pose.y;
    if (
      dx ||
      dz ||
      dy ||
      next.heading !== pose.heading ||
      next.pitch !== pose.pitch ||
      next.roll !== pose.roll ||
      next.tipped !== pose.tipped
    ) {
      // The camera keeps its angle and follows the rover
      camera.position.x += dx;
      camera.position.y += dy;
      camera.position.z += dz;
      controls.target.x += dx;
      controls.target.y += dy;
      controls.target.z += dz;
      pose.x = next.x;
      pose.z = next.z;
      pose.heading = next.heading;
      pose.y = next.y;
      pose.pitch = next.pitch;
      pose.roll = next.roll;
      pose.tipped = next.tipped;
      placeRover();
      controls.update();
      changed = true;
    }
    // The wheels turn by how far each side went since the last frame
    const seconds = frame?.seconds ?? 0;
    const dt = Math.max(0, seconds - lastSeconds);
    lastSeconds = seconds;
    if (next.left || next.right) {
      turnLeft -= (next.left * dt) / WHEEL_RADIUS;
      turnRight -= (next.right * dt) / WHEEL_RADIUS;
      for (const wheel of wheels) {
        wheel.mesh.rotation.x = wheel.side === 'left' ? turnLeft : turnRight;
      }
      changed = true;
    }
    if (parts.includes('lightSensor')) {
      // The sky darkens as the light the sensor reads, and the LED, which no light dims, shows in it
      const level = daylightOf(frame?.analog.light);
      if (level !== daylight) {
        daylight = level;
        sky.intensity = SKY_LIGHT * level;
        sun.intensity = SUN_LIGHT * level;
        const color = new THREE.Color(SKY).multiplyScalar(level);
        (scene.background as InstanceType<Three['Color']>).copy(color);
        scene.fog!.color.copy(color);
        changed = true;
      }
    }
    if (parts.includes('led')) {
      // Lit as much of the frame as pin 13 was high, so PWM dims it
      const glow = frame ? Math.round((frame.duty[13] ?? 0) * 20) / 20 : 0;
      if (glow !== ledGlow) {
        ledGlow = glow;
        ledMaterial.color.set(LED_OFF).lerp(new THREE.Color(LED_ON), glow);
        changed = true;
      }
    }
    const ping = frame?.ping ?? null;
    if (parts.includes('distanceSensor') && ping && ping.seconds !== pingSeconds) {
      pingSeconds = ping.seconds;
      const shape = beamOf(ping);
      beam.position.set(shape.from[0], heightAt(ping.from.x, ping.from.z) + 0.3, shape.from[2]);
      beam.rotation.y = shape.yaw;
      beam.scale.set(shape.length, shape.length, shape.length);
      beamHit = ping.hit !== null;
      if (ping.hit) {
        hitDot.position
          .set(...toScene(ping.hit.x, ping.hit.z))
          .setY(heightAt(ping.hit.x, ping.hit.z) + 0.3);
      }
      beamFrom = performance.now();
      changed = true;
    }
    const nowBumping = frame?.rover.bumping ?? false;
    if (nowBumping !== bumping) {
      bumping = nowBumping;
      bumperMaterial.color.set(bumping ? PART_COLOR.bumper : DARK);
      changed = true;
    }
    const nowPressed = frame?.pressed ?? false;
    if (nowPressed !== pressed) {
      pressed = nowPressed;
      buttonCap.scale.y = pressed ? 0.4 : 1;
      changed = true;
    }
    if (next.crashedInto !== crashed) {
      if (crashed !== null) rockMeshes.setColorAt(crashed, new THREE.Color(ROCK));
      crashed = next.crashedInto;
      const rock = crashed === null ? null : rocks[crashed];
      hitRing.visible = !!rock;
      if (rock && crashed !== null) {
        rockMeshes.setColorAt(crashed, new THREE.Color(0xa8483a));
        hitRing.position.set(...toScene(rock.x, rock.z));
        hitRing.position.y = heightAt(rock.x, rock.z) + 0.01;
        hitRing.scale.setScalar(rock.r);
        shakeFrom = performance.now();
      }
      rockMeshes.instanceColor!.needsUpdate = true;
      changed = true;
    }
    if (changed) redraw();
  };

  placeRover();
  resize();
  resetCamera();

  return {
    show,
    resetCamera,
    dispose() {
      destroyed = true;
      cancelAnimationFrame(rafId);
      watcher.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', lost);
      scene.traverse((object) => {
        const mesh = object as InstanceType<Three['Mesh']>;
        mesh.geometry?.dispose();
        const material = mesh.material;
        if (Array.isArray(material)) material.forEach((m) => m.dispose());
        else material?.dispose();
      });
      textures.forEach((texture) => texture.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
