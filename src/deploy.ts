import { apiPost } from './api.js';
import { collectFiles } from './files.js';
import { mimeLookup } from './mime.js';
import { request } from 'undici';
import pLimit from 'p-limit';
import fs from 'node:fs/promises';

export async function deploy(distDir: string, dryRun = false) {
  const files = await collectFiles(distDir);
  if (files.length === 0) throw new Error(`No files found in ${distDir}`);

  const manifest = files.map(f => ({ path: f.rel, sha256: f.sha256, size: f.size, contentType: mimeLookup(f.rel) }));

  if (dryRun) {
    return { dryRun: true, files: manifest.length };
  }

  const open = await apiPost<{ id: string; missing_hashes: string[]; preview_url?: string }>(`/v1/deploys`, { manifest });

  const need = new Set(open.missing_hashes);
  const toUpload = files.filter(f => need.has(f.sha256));

  const limit = pLimit(8);
  await Promise.all(
    toUpload.map(f => limit(async () => {
      const presign = await apiPost<{ url: string; headers?: Record<string,string> }>(`/v1/uploads/presign`, {
        sha256: f.sha256,
        size: f.size,
        contentType: mimeLookup(f.rel),
      });
      const data = await fs.readFile(f.abs);
      const { statusCode } = await request(presign.url, { method: 'PUT', body: data, headers: presign.headers });
      if (statusCode >= 400) throw new Error(`Upload failed for ${f.rel}: ${statusCode}`);
    }))
  );

  const final = await apiPost<{ id: string; preview_url: string }>(`/v1/deploys/${open.id}/finalize`, {});
  return final;
}

