export interface Tone {
  dark: string;
  mid: string;
  light: string;
}

// The outlines every crown is drawn from, from the plainest circlet up to the seven-spiked
// royal crown. Every step up only grows the outline: more points, or a taller middle spire,
// so no crown ever takes away what the one below it has.
export type CrownShape = 'circlet' | 'arc' | 'spire' | 'royal';

export interface CrownStyle {
  metal: Tone;
  shape: CrownShape;
  // The band filled with steel blue instead of metal
  steelBand?: boolean;
  // A steel blue ball on every point (the middle spire wears a bigger stone instead)
  steelTips?: boolean;
  // The orb on the left and the sceptre on the right, beside the crown
  regalia?: boolean;
  // Place 1 only: the brand star on the middle spike, with short rays and a steel blue halo
  coronation?: boolean;
}

// Metals darkened at the edges so they still read apart at 28 px
const BRONZE: Tone = { dark: '#5e3519', mid: '#b0683a', light: '#e3a877' };
const SILVER: Tone = { dark: '#555b66', mid: '#b2b8c2', light: '#eef0f4' };
const GOLD: Tone = { dark: '#8a5c08', mid: '#e8b23a', light: '#fff0b3' };

// The steel blue of every stone and the band
export const STEEL: Tone = { dark: '#2b455b', mid: '#7198b4', light: '#bdd5e6' };

// Leaderboard crowns for places 1 to 10. Read from the bottom up, each is the one below it
// with a single change: a richer outline, a steel blue band, a new metal, steel blue stones, the
// regalia, and finally the coronation. Within one metal every crown still tells apart from
// its neighbours at the crown's real size (28-34 px).
export const CROWNS: CrownStyle[] = [
  // 1: the brand star on the middle spike, rays around it and a steel blue halo behind
  {
    metal: GOLD,
    shape: 'royal',
    steelBand: true,
    steelTips: true,
    regalia: true,
    coronation: true,
  },
  // 2: the orb and the sceptre beside it
  { metal: GOLD, shape: 'royal', steelBand: true, steelTips: true, regalia: true },
  // 3: seven sharp spikes round the middle one
  { metal: GOLD, shape: 'royal', steelBand: true, steelTips: true },
  // 4: gold
  { metal: GOLD, shape: 'spire', steelBand: true, steelTips: true },
  // 5: a tall middle spire wearing a big steel blue stone
  { metal: SILVER, shape: 'spire', steelBand: true, steelTips: true },
  // 6: steel blue balls on the points
  { metal: SILVER, shape: 'arc', steelBand: true, steelTips: true },
  // 7: silver
  { metal: SILVER, shape: 'arc', steelBand: true },
  // 8: the band turns steel blue
  { metal: BRONZE, shape: 'arc', steelBand: true },
  // 9: five rounded points instead of three
  { metal: BRONZE, shape: 'arc' },
  // 10: a low bronze circlet with three points
  { metal: BRONZE, shape: 'circlet' },
];
