import fs from 'node:fs/promises';
import path from 'node:path';
import ignore from 'ignore';

export async function loadIgnore(distDir: string) {
  const ig = ignore();
  const candidates = [path.join(process.cwd(), '.pushnowignore')];
  for (const file of candidates) {
    try {
      const content = await fs.readFile(file, 'utf8');
      ig.add(content.split(/\r?\n/));
    } catch {}
  }
  return ig;
}

