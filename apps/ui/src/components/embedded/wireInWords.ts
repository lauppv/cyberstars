import type { TFunction } from 'i18next';
import type { WiringLine } from './parseWiring';

// What a wiring picture says, for a screen reader and the static page: "Pin 9 → TRIG (distance sensor)"
export function wireInWords(wire: WiringLine, t: TFunction): string {
  return t(`embeddedBlocks.wire.${wire.direction}`, {
    pin: wire.name,
    label: wire.label,
    part: t(`embeddedBlocks.parts.${wire.part}`),
  });
}
