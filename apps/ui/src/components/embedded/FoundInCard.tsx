import { useTranslation } from 'react-i18next';
import {
  AirVent,
  AlarmClock,
  Ambulance,
  Battery,
  Bell,
  Bike,
  Bot,
  Bus,
  Calculator,
  Camera,
  Car,
  Cctv,
  Coffee,
  Construction,
  DoorOpen,
  Drill,
  Drone,
  Earth,
  Factory,
  Fan,
  Forklift,
  Fuel,
  Gamepad2,
  Gauge,
  Headphones,
  HeartPulse,
  Heater,
  Joystick,
  Keyboard,
  Lamp,
  Lightbulb,
  Lock,
  Microwave,
  Mouse,
  ParkingMeter,
  Plane,
  Plug,
  Printer,
  Projector,
  Radio,
  Refrigerator,
  Rocket,
  Router,
  Satellite,
  Scale,
  Ship,
  Siren,
  Smartphone,
  Snowflake,
  Speaker,
  Sprout,
  Stethoscope,
  Sun,
  Thermometer,
  ToyBrick,
  Tractor,
  Train,
  Truck,
  Tv,
  WashingMachine,
  Watch,
  Wifi,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import type { FoundIn, FoundInIcon } from './parseFoundIn';
import { BOARD } from './look';
import { Words } from './Words';

// The card that ends an embedded lesson (```found-in): where what it taught
// is used in real life, the same look in every lesson, its uses side by side
// where they fit and one under the other on a phone.

const ICONS: Record<FoundInIcon, LucideIcon> = {
  'air-vent': AirVent,
  'alarm-clock': AlarmClock,
  ambulance: Ambulance,
  battery: Battery,
  bell: Bell,
  bike: Bike,
  bus: Bus,
  calculator: Calculator,
  camera: Camera,
  car: Car,
  cctv: Cctv,
  coffee: Coffee,
  construction: Construction,
  door: DoorOpen,
  drill: Drill,
  drone: Drone,
  factory: Factory,
  fan: Fan,
  forklift: Forklift,
  fridge: Refrigerator,
  fuel: Fuel,
  gamepad: Gamepad2,
  gauge: Gauge,
  headphones: Headphones,
  heart: HeartPulse,
  heater: Heater,
  joystick: Joystick,
  keyboard: Keyboard,
  lamp: Lamp,
  lightbulb: Lightbulb,
  lock: Lock,
  microwave: Microwave,
  mouse: Mouse,
  parking: ParkingMeter,
  phone: Smartphone,
  plane: Plane,
  plant: Sprout,
  plug: Plug,
  printer: Printer,
  projector: Projector,
  radio: Radio,
  robot: Bot,
  rocket: Rocket,
  router: Router,
  satellite: Satellite,
  scale: Scale,
  ship: Ship,
  siren: Siren,
  snowflake: Snowflake,
  speaker: Speaker,
  stethoscope: Stethoscope,
  sun: Sun,
  thermometer: Thermometer,
  toy: ToyBrick,
  tractor: Tractor,
  train: Train,
  truck: Truck,
  tv: Tv,
  'washing-machine': WashingMachine,
  watch: Watch,
  wifi: Wifi,
  wind: Wind,
};

export function FoundInCard({ foundIn }: { foundIn: FoundIn }) {
  const { t } = useTranslation();
  return (
    <aside
      className="my-6 rounded-[var(--radius)] p-4 flex flex-col gap-3 font-sans whitespace-normal [&_p]:m-0!"
      style={{
        border: `1px solid color-mix(in srgb, ${BOARD.stroke} 45%, transparent)`,
        borderLeft: `3px solid ${BOARD.stroke}`,
        background: `color-mix(in srgb, ${BOARD.stroke} 7%, transparent)`,
      }}
    >
      <p className="flex items-center gap-2 font-semibold text-[var(--text)]">
        <Earth size={18} aria-hidden style={{ color: BOARD.stroke }} />
        {t('embeddedBlocks.foundInTitle')}
      </p>
      <p className="text-[var(--text)]">
        <Words text={foundIn.text} />
      </p>
      <ul className="list-none p-0 m-0 flex flex-wrap gap-2">
        {foundIn.uses.map(({ icon, text }) => {
          const Icon = ICONS[icon];
          return (
            <li
              key={icon}
              data-use={icon}
              className="flex-1 basis-[180px] flex items-start gap-2.5 p-2.5 m-0 rounded-[var(--radius-sm)] bg-[var(--panel-bg)] border border-[var(--border)] text-[14px] text-[var(--text2)]"
            >
              <span
                className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: `color-mix(in srgb, ${BOARD.stroke} 18%, transparent)` }}
              >
                <Icon size={17} aria-hidden style={{ color: BOARD.stroke }} />
              </span>
              <span className="min-w-0">
                <Words text={text} />
              </span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
