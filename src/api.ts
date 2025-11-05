import { request } from 'undici';
import { requireAuth } from './config.js';

export async function apiGet<T>(path: string): Promise<T> {
  const { api_url, token } = requireAuth();
  const { body, statusCode } = await request(api_url + path, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (statusCode >= 400) throw new Error(`GET ${path} failed with ${statusCode}`);
  return (await body.json()) as T;
}

export async function apiPost<T>(path: string, json: any): Promise<T> {
  const { api_url, token } = requireAuth();
  const { body, statusCode } = await request(api_url + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(json),
  });
  if (statusCode >= 400) {
    const text = await body.text();
    throw new Error(`POST ${path} failed: ${statusCode} ${text}`);
  }
  return (await body.json()) as T;
}

export async function apiDelete<T>(path: string): Promise<T> {
  const { api_url, token } = requireAuth();
  const { body, statusCode } = await request(api_url + path, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (statusCode >= 400) throw new Error(`DELETE ${path} failed with ${statusCode}`);
  return (await body.json()) as T;
}

