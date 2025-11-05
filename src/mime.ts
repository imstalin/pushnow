import { lookup } from 'mime-types';
export function mimeLookup(p: string) { return lookup(p) || 'application/octet-stream'; }

