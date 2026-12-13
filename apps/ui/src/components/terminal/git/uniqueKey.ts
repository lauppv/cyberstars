// React keys from names the server may have cut: two long names cut to the
// same text get the same key, so each repeat gets a number after a NUL, which
// no name holds. The first keeps the plain key, so a label that moves still
// slides as the same one.
export function uniqueKeys(): (key: string) => string {
  const seen = new Map<string, number>();
  return (key) => {
    const times = seen.get(key) ?? 0;
    seen.set(key, times + 1);
    return times ? `${key}\0${times}` : key;
  };
}
