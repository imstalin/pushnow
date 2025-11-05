const left = ['brisk','calm','clever','daring','eager','gentle','lucid','mighty','nimble','proud','quiet','rapid','sunny','witty'];
const right = ['otter','lynx','panda','kiwi','eagle','orca','yak','mole','fox','seal','tiger','yak','bat','tern'];

export function petname(seed: string): string {
  // Stable-ish hash → adjective-animal-N suffix
  let h = 2166136261;
  for (const ch of seed) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  const a = left[Math.abs(h) % left.length];
  const b = right[Math.abs((h >>> 8)) % right.length];
  const n = Math.abs((h >>> 16) % 97) + 1;
  return `${a}-${b}-${n}`;
}

