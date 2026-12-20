// How an embedded lesson ends (```found-in): where the part or the idea is
// used in real life, a line or two, then one to three uses, each named by a
// picture from FOUND_IN_ICONS. The page no longer draws the picture (#872);
// the name still has to be one of them, so the lessons stay alike and the
// pictures can come back without touching them:
//
//   ```found-in
//   The same sensor sits in machines that must not bump into things.
//   - car: A car's parking sensors beep faster as the wall gets closer.
//   - robot: A robot vacuum slows down before it reaches the sofa.
//   - drone: A drone keeps its height above the ground.
//   ```
//
// A Romanian lesson translates the words and keeps the names. An ending that
// doesn't read gets a reason, which the content check prints and the lesson
// shows the fence as plain text for.

const FOUND_IN_ICONS = [
  'air-vent',
  'alarm-clock',
  'ambulance',
  'battery',
  'bell',
  'bike',
  'bus',
  'calculator',
  'camera',
  'car',
  'cctv',
  'coffee',
  'construction',
  'door',
  'drill',
  'drone',
  'factory',
  'fan',
  'forklift',
  'fridge',
  'fuel',
  'gamepad',
  'gauge',
  'headphones',
  'heart',
  'heater',
  'joystick',
  'keyboard',
  'lamp',
  'lightbulb',
  'lock',
  'microwave',
  'mouse',
  'parking',
  'phone',
  'plane',
  'plant',
  'plug',
  'printer',
  'projector',
  'radio',
  'robot',
  'rocket',
  'router',
  'satellite',
  'scale',
  'ship',
  'siren',
  'snowflake',
  'speaker',
  'stethoscope',
  'sun',
  'thermometer',
  'toy',
  'tractor',
  'train',
  'truck',
  'tv',
  'washing-machine',
  'watch',
  'wifi',
  'wind',
] as const;

type FoundInIcon = (typeof FOUND_IN_ICONS)[number];

export interface FoundIn {
  text: string;
  uses: { icon: FoundInIcon; text: string }[];
}

export type FoundInReading = { foundIn: FoundIn } | { problem: string };

const USE = /^-\s+([a-z-]+):\s*(.*)$/;
const INTRO_LINES = 2;
const INTRO_MAX = 280;
const USES_MAX = 3;
const USE_MAX = 160;

export function parseFoundIn(source: string): FoundInReading {
  const intro: string[] = [];
  const uses: FoundIn['uses'] = [];
  for (const raw of source.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (!line.startsWith('-')) {
      if (uses.length) return { problem: 'its words come before its uses' };
      intro.push(line);
      continue;
    }
    const use = USE.exec(line);
    if (!use) return { problem: `"${line}" must read as "- car: words"` };
    const [, icon, text] = use;
    if (!FOUND_IN_ICONS.includes(icon as FoundInIcon)) {
      return { problem: `${icon} isn't a picture it knows (see FOUND_IN_ICONS)` };
    }
    if (uses.some((u) => u.icon === icon)) return { problem: `${icon} is there twice` };
    if (!text) return { problem: `the ${icon} use has no words` };
    if (text.length > USE_MAX) {
      return { problem: `the ${icon} use is longer than ${USE_MAX} characters` };
    }
    uses.push({ icon: icon as FoundInIcon, text });
  }
  if (!intro.length) return { problem: 'it needs a line or two before its uses' };
  if (intro.length > INTRO_LINES)
    return { problem: `it has more than ${INTRO_LINES} lines before its uses` };
  const text = intro.join(' ');
  if (text.length > INTRO_MAX) {
    return { problem: `its words are longer than ${INTRO_MAX} characters` };
  }
  if (!uses.length || uses.length > USES_MAX) return { problem: `it needs 1 to ${USES_MAX} uses` };
  return { foundIn: { text, uses } };
}
