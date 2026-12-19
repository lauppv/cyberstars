/* eslint-disable @typescript-eslint/no-explicit-any */
// The planets: the looks they can wear and how one is built, with the marks
// that tell the student which ones are theirs. Everything random in a planet
// comes from `rand`, seeded by its lesson, so it looks the same on every visit.

export const PLANET_LOOKS = [
  {
    type: 'rocky',
    palette: ['#a04020', '#d96030', '#f08040', '#642010'],
    glow: 0xff8855,
  },
  {
    type: 'rocky',
    palette: ['#6a5040', '#8a6850', '#a08060', '#3a2820'],
    glow: 0xa08070,
  },
  {
    type: 'earthlike',
    palette: ['#1a3a6f', '#2a78c4', '#3aa05f', '#dca555', '#f0e0a8'],
    glow: 0x70a8e0,
  },
  {
    type: 'earthlike',
    palette: ['#1f4a30', '#2d8060', '#46d4a8', '#0a2820', '#80f0c8'],
    glow: 0x66e4be,
  },
  {
    type: 'ocean',
    palette: ['#0a3a6a', '#1a78d0', '#5fb8f0', '#0a1a3a'],
    glow: 0x70b8ff,
  },
  {
    type: 'desert',
    palette: ['#8a6a20', '#d4a060', '#b08040', '#3a2a10'],
    glow: 0xe0b070,
  },
  {
    type: 'gas',
    palette: ['#5a3a8a', '#8a5fd0', '#b088f0', '#3a2060', '#d0a8ff'],
    glow: 0xb088ff,
  },
  {
    type: 'gas',
    palette: ['#3a4a8a', '#5a78d0', '#88a0f0', '#202850'],
    glow: 0x88a0ff,
  },
  {
    type: 'gas',
    palette: ['#8a4030', '#d07050', '#f0a050', '#502010', '#ffc080'],
    glow: 0xff9050,
  },
  {
    type: 'ice',
    palette: ['#a8c8ff', '#dde8f8', '#608ad0', '#ffffff', '#88a8d0'],
    glow: 0xa8c8ff,
  },
  {
    type: 'ice',
    palette: ['#80e0e0', '#b0f0f0', '#48a0a0', '#ffffff'],
    glow: 0x90f0f0,
  },
  {
    type: 'lava',
    palette: ['#3a0a0a', '#8a1a08', '#d04408', '#ff7020', '#1a0000'],
    glow: 0xff5020,
  },
  {
    type: 'rocky',
    palette: ['#404060', '#606080', '#8080a0', '#2a2a40'],
    glow: 0x8080b0,
  },
];

function planetTexture(THREE: any, rand: () => number, palette: string[], type: string) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = palette[0];
  ctx.fillRect(0, 0, 512, 256);
  if (type === 'banded' || type === 'gas') {
    for (let y = 0; y < 256; y += 2) {
      const t = y / 256;
      const noise = Math.sin(t * 24 + rand()) * 0.4 + Math.sin(t * 8) * 0.6;
      const ci = Math.floor(Math.abs(noise) * palette.length) % palette.length;
      ctx.fillStyle = palette[ci];
      ctx.globalAlpha = 0.6 + rand() * 0.4;
      ctx.fillRect(0, y, 512, 2);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = palette[palette.length - 1];
    ctx.beginPath();
    ctx.ellipse(160, 130, 28, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'rocky' || type === 'desert' || type === 'lava') {
    for (let i = 0; i < 700; i++) {
      const r = 2 + rand() * 22;
      ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
      ctx.globalAlpha = 0.4 + rand() * 0.5;
      ctx.beginPath();
      ctx.arc(rand() * 512, rand() * 256, r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (type === 'lava') {
      for (let i = 0; i < 80; i++) {
        ctx.fillStyle = '#ff5520';
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(rand() * 512, rand() * 256, 1 + rand() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  } else if (type === 'earthlike' || type === 'ocean') {
    ctx.fillStyle = palette[0];
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = palette[1 + (i % (palette.length - 1))];
      ctx.beginPath();
      const cx = rand() * 512,
        cy = rand() * 256;
      for (let a = 0; a < Math.PI * 2; a += 0.3) {
        const rr = 18 + rand() * 50;
        const px = cx + Math.cos(a) * rr,
          py = cy + Math.sin(a) * rr * 0.5;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    for (let i = 0; i < 32; i++) {
      ctx.beginPath();
      ctx.ellipse(rand() * 512, rand() * 256, 8 + rand() * 30, 4 + rand() * 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (type === 'ice') {
    ctx.fillStyle = palette[0];
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = palette[1 + (i % (palette.length - 1))];
      ctx.globalAlpha = 0.5 + rand() * 0.4;
      ctx.fillRect(rand() * 512, rand() * 256, 4 + rand() * 40, 1 + rand() * 4);
    }
    ctx.strokeStyle = palette[palette.length - 1];
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 1;
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      let x = rand() * 512,
        y = rand() * 256;
      ctx.moveTo(x, y);
      for (let j = 0; j < 6; j++) {
        x += (rand() - 0.5) * 60;
        y += (rand() - 0.5) * 30;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function ringTexture(THREE: any, colors: string[]) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 32;
  const ctx = c.getContext('2d')!;
  for (let x = 0; x < 256; x++) {
    const t = x / 256;
    let alpha = 0.7 + Math.sin(t * 40) * 0.25 - Math.pow(Math.sin(t * 8), 12) * 0.7;
    alpha = Math.max(0, Math.min(1, alpha));
    ctx.fillStyle = colors[Math.floor(t * colors.length) % colors.length];
    ctx.globalAlpha = alpha;
    ctx.fillRect(x, 0, 1, 32);
  }
  return new THREE.CanvasTexture(c);
}

export function makePlanet(
  THREE: any,
  look: (typeof PLANET_LOOKS)[number],
  radius: number,
  position: number[],
  rand: () => number,
) {
  const spec = { ...look, radius };
  const group = new THREE.Group();
  group.position.set(...position);

  const tex = planetTexture(THREE, rand, spec.palette, spec.type);
  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(spec.radius, 40, 40),
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.85,
      metalness: spec.type === 'ocean' ? 0.4 : 0.05,
    }),
  );
  planet.rotation.z = (rand() - 0.5) * 0.5;
  planet.userData.spin = 0.001 + rand() * 0.003;
  group.add(planet);

  const atmMat = new THREE.MeshBasicMaterial({
    color: spec.glow,
    transparent: true,
    opacity: 0.16,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  group.add(new THREE.Mesh(new THREE.SphereGeometry(spec.radius * 1.08, 24, 24), atmMat));

  if (spec.type === 'lava') {
    planet.material.emissive = new THREE.Color(0xff3010);
    planet.material.emissiveIntensity = 0.45;
  }

  if ((spec.type === 'gas' || spec.type === 'banded') && rand() < 0.55) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(spec.radius * 1.55, spec.radius * 2.4, 96),
      new THREE.MeshBasicMaterial({
        map: ringTexture(THREE, spec.palette),
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    ring.rotation.x = Math.PI * (0.38 + rand() * 0.18);
    ring.rotation.z = (rand() - 0.5) * 0.5;
    group.add(ring);
  } else if (rand() < 0.18) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(spec.radius * 1.5, spec.radius * 2.2, 96),
      new THREE.MeshBasicMaterial({
        map: ringTexture(THREE, spec.palette),
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    ring.rotation.x = Math.PI * 0.42;
    group.add(ring);
  }

  // moons
  const moonCount = rand() < 0.45 ? 0 : rand() < 0.7 ? 1 : rand() < 0.7 ? 2 : 3;
  const moons: any[] = [];
  for (let mi = 0; mi < moonCount; mi++) {
    const moonR = spec.radius * (0.08 + rand() * 0.22);
    const moonDist = spec.radius * (2.2 + mi * 1.2 + rand() * 0.9);
    const moonAngle = rand() * Math.PI * 2;
    const tiltX = (rand() - 0.5) * Math.PI;
    const tiltZ = (rand() - 0.5) * Math.PI * 0.7;
    const orbitPivot = new THREE.Group();
    orbitPivot.rotation.x = tiltX;
    orbitPivot.rotation.z = tiltZ;
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(moonR, 16, 16),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(0.55 + rand() * 0.3, 0.55 + rand() * 0.3, 0.6 + rand() * 0.3),
        roughness: 0.9,
      }),
    );
    moon.position.set(Math.cos(moonAngle) * moonDist, 0, Math.sin(moonAngle) * moonDist);
    moon.userData.orbit = {
      radius: moonDist,
      angle: moonAngle,
      speed: (rand() < 0.5 ? -1 : 1) * (0.0006 + rand() * 0.0024),
    };
    orbitPivot.add(moon);
    group.add(orbitPivot);
    moons.push(moon);
  }
  planet.userData.moons = moons;

  return { group, planet, moons };
}

// How a planet is marked: a padlock over it, and the planet dimmed, while its
// lesson isn't done; not at all while it is otherwise out of reach (no
// questions yet); a faint white ring while it can be conquered, a blue ring and glow once it is the student's
// (pulsing while its recap is open), and a gold ring besides once it is theirs
// for good. The glow shows from far away; the map uses the same colours.
export type PlanetMark = 'none' | 'locked' | 'open' | 'owned' | 'recap' | 'forever';

const OWNED_BLUE = 0x4da3ff;
const OPEN_WHITE = 0xdfe6ff;
const FOREVER_GOLD = 0xffcc55;
const LOCK_GREY = 0xaab3c8;
// How much of its light a locked planet keeps.
const LOCKED_DIM = 0x8c8c8c;

let glowTexture: any = null;
function glow(THREE: any) {
  if (glowTexture) return glowTexture;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.3, 'rgba(255,255,255,0.35)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  glowTexture = new THREE.CanvasTexture(c);
  return glowTexture;
}

// One padlock for every locked planet: a shackle over a body with a keyhole,
// light on a clear ground, coloured by the sprite.
let lockTexture: any = null;
function padlock(THREE: any) {
  if (lockTexture) return lockTexture;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(64, 52, 22, Math.PI, 0);
  ctx.lineTo(86, 64);
  ctx.moveTo(42, 52);
  ctx.lineTo(42, 64);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  // the body's rounded corners drawn with arcTo, since roundRect is missing
  // before Safari 16 and Firefox 112
  const [x, y, w, h, r] = [28, 62, 72, 54, 10];
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(64, 84, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(60, 86, 8, 16);
  lockTexture = new THREE.CanvasTexture(c);
  return lockTexture;
}

export interface Marks {
  ring: any;
  gold: any;
  halo: any;
  lock: any;
  // the planet's own sphere, dimmed while it is locked
  planet: any;
  mark: PlanetMark;
}

export function addMarks(THREE: any, group: any, planet: any, radius: number): Marks {
  const torus = (r: number, color: number) => {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(r, Math.max(2.5, radius * 0.03), 8, 128),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false }),
    );
    mesh.rotation.x = Math.PI / 2.4;
    mesh.visible = false;
    group.add(mesh);
    return mesh;
  };
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glow(THREE),
      color: OWNED_BLUE,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  halo.scale.set(radius * 7, radius * 7, 1);
  halo.visible = false;
  group.add(halo);
  const lock = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: padlock(THREE),
      color: LOCK_GREY,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    }),
  );
  lock.scale.set(radius * 0.9, radius * 0.9, 1);
  lock.position.y = radius * 1.6;
  lock.visible = false;
  group.add(lock);
  return {
    ring: torus(radius * 1.9, OWNED_BLUE),
    gold: torus(radius * 2.15, FOREVER_GOLD),
    halo,
    lock,
    planet,
    mark: 'none',
  };
}

export function setMark(marks: Marks, mark: PlanetMark): void {
  marks.mark = mark;
  const owned = mark === 'owned' || mark === 'recap' || mark === 'forever';
  const ringed = mark !== 'none' && mark !== 'locked';
  marks.lock.visible = mark === 'locked';
  marks.planet.material.color.setHex(mark === 'locked' ? LOCKED_DIM : 0xffffff);
  marks.ring.visible = ringed;
  marks.ring.material.color.setHex(owned ? OWNED_BLUE : OPEN_WHITE);
  marks.ring.material.opacity = owned ? 0.85 : 0.35;
  marks.gold.visible = mark === 'forever';
  marks.gold.material.opacity = 0.8;
  marks.halo.visible = ringed;
  marks.halo.material.color.setHex(owned ? OWNED_BLUE : OPEN_WHITE);
  marks.halo.material.opacity = owned ? 0.55 : 0.18;
}

// Turns the rings slowly and makes an open recap pulse; `dtN` is the frame's
// time in 16 ms steps.
export function animateMarks(marks: Marks, now: number, dtN: number): void {
  if (marks.mark === 'none' || marks.mark === 'locked') return;
  marks.ring.rotation.z += 0.002 * dtN;
  marks.gold.rotation.z -= 0.0015 * dtN;
  if (marks.mark === 'recap') {
    const pulse = 0.5 + 0.5 * Math.sin(now * 0.004);
    marks.ring.material.opacity = 0.45 + 0.5 * pulse;
    marks.halo.material.opacity = 0.3 + 0.45 * pulse;
  }
}

// What a planet has grown since it was conquered: lights on its ground, which
// turn with it, and stations in orbit, each a small body with a glow around
// it. They are made the first time the planet has some. The stations hang
// from `orbit`, so they can all be left undrawn from too far to see them.
export interface Growth {
  lights: any;
  orbit: any;
  stations: any[];
}

const STATION_WHITE = 0xdcecff;
const STATION_GLOW = 0x9fd0ff;

// One texture of city lights for every planet: clusters of warm dots, none
// near the poles, where the sphere squeezes them.
let lightsTexture: any = null;
function cityLights(THREE: any) {
  if (lightsTexture) return lightsTexture;
  // its own stream, so the planet that asks first doesn't spend its own on it
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ffd9a0';
  for (let i = 0; i < 90; i++) {
    const cx = rand() * 1024;
    const cy = 80 + rand() * 352;
    const spread = 6 + rand() * 22;
    const dots = 14 + Math.floor(rand() * 34);
    for (let d = 0; d < dots; d++) {
      const a = rand() * Math.PI * 2;
      const r = rand() * rand() * spread;
      ctx.globalAlpha = 0.5 + rand() * 0.5;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * r * 1.6, cy + Math.sin(a) * r, 0.5 + rand() * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  lightsTexture = new THREE.CanvasTexture(c);
  lightsTexture.wrapS = THREE.RepeatWrapping;
  return lightsTexture;
}

export function addGrowth(
  THREE: any,
  group: any,
  planet: any,
  radius: number,
  count: number,
  rand: () => number,
): Growth {
  const lights = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.012, 32, 32),
    new THREE.MeshBasicMaterial({
      map: cityLights(THREE),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  planet.add(lights);

  const size = Math.max(3, radius * 0.045);
  const body = new THREE.OctahedronGeometry(size);
  const metal = new THREE.MeshBasicMaterial({ color: STATION_WHITE });
  const light = new THREE.SpriteMaterial({
    map: glow(THREE),
    color: STATION_GLOW,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const orbit = new THREE.Group();
  group.add(orbit);
  const stations: any[] = [];
  for (let i = 0; i < count; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.x = (rand() - 0.5) * Math.PI * 0.9;
    pivot.rotation.z = (rand() - 0.5) * Math.PI * 0.9;
    const station = new THREE.Mesh(body, metal);
    const shine = new THREE.Sprite(light);
    shine.scale.set(size * 7, size * 7, 1);
    station.add(shine);
    station.userData.orbit = {
      radius: radius * (1.25 + 0.07 * i),
      angle: rand() * Math.PI * 2,
      speed: (rand() < 0.5 ? -1 : 1) * (0.004 + rand() * 0.003),
    };
    station.visible = false;
    pivot.add(station);
    orbit.add(pivot);
    stations.push(station);
  }
  return { lights, orbit, stations };
}

// Shows the planet's first `stations` stations, and its lights and the glow
// around it as bright and wide as `grown`, from 0 to 1, says.
export function setGrowth(
  growth: Growth,
  marks: Marks,
  radius: number,
  stations: number,
  grown: number,
): void {
  growth.stations.forEach((station, i) => (station.visible = i < stations));
  growth.lights.material.opacity = 0.25 + 0.6 * grown;
  const halo = radius * (7 + 3 * grown);
  marks.halo.scale.set(halo, halo, 1);
}

export function animateGrowth(growth: Growth, dtN: number): void {
  for (const station of growth.stations) {
    if (!station.visible) continue;
    const o = station.userData.orbit;
    o.angle += o.speed * dtN;
    station.position.set(Math.cos(o.angle) * o.radius, 0, Math.sin(o.angle) * o.radius);
    station.rotation.y += 0.01 * dtN;
  }
}
