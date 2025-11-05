import Conf from 'conf';

export type PushnowConfig = { api_url: string; token: string };

const schema = { api_url: { type: 'string' }, token: { type: 'string' } } as const;

export const store = new Conf<PushnowConfig>({
  projectName: 'pushnow',
  schema: schema as any,
});

export function setLogin(api_url: string, token: string) {
  store.set({ api_url, token });
}

export function requireAuth(): PushnowConfig {
  const api_url = store.get('api_url');
  const token = store.get('token');
  if (!api_url || !token) throw new Error('Not logged in. Run `pushnow login --token <TOKEN> --api <URL>`');
  return { api_url, token };
}

