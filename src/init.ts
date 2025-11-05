import fs from 'node:fs/promises';
import path from 'node:path';
import fg from 'fast-glob';

export async function initProject() {
  const cwd = process.cwd();
  const candidates = ['dist', 'build', '.next/out', '.next', 'public'];
  const found = (await fg(candidates.filter(Boolean), { onlyDirectories: true, cwd })).shift() || 'dist';
  const cfg = { dist: found };
  const file = path.join(cwd, 'pushnow.json');
  await fs.writeFile(file, JSON.stringify(cfg, null, 2));
  return { file, dist: found };
}

