// A seeded random generator, so a scenario's rocks and noise are the same on
// every run, every device and the server: never Math.random.

/** mulberry32: a number in [0, 1) each call, the same sequence for the same seed */
export function seededRandom(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A sequence of its own for one part of the run (a floating pin, a sensor's
 * noise): what one part draws doesn't shift what another gets
 */
export function seededStream(seed: number, stream: string): () => number {
  let hash = seed | 0;
  for (let i = 0; i < stream.length; i++) hash = Math.imul(hash ^ stream.charCodeAt(i), 0x5bd1e995);
  return seededRandom(hash ^ (hash >>> 13));
}
