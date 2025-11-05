import fg from 'fast-glob';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { loadIgnore } from './ignore.js';

export type FileEntry = { rel: string; abs: string; size: number; sha256: string };

export async function collectFiles(distDir: string): Promise<FileEntry[]> {
  const ig = await loadIgnore(distDir);
  const entries = await fg(['**/*'], { cwd: distDir, dot: false, onlyFiles: true, followSymbolicLinks: false });
  const items: FileEntry[] = [];
  for (const rel of entries) {
    if (ig.ignores(rel)) continue;
    const abs = path.join(distDir, rel);
    const buf = await fs.readFile(abs);
    const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
    items.push({ rel, abs, size: buf.length, sha256 });
  }
  return items;
}

