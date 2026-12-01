const TIMEOUT_MS = 5000;

async function getJson(path: string): Promise<unknown> {
  const response = await fetch(path, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) {
    throw new Error(`GET ${path} failed with ${response.status}`);
  }
  return response.json();
}

export const getUser = (id: string) => getJson(`/api/users/${id}`);
export const getTeam = (id: string) => getJson(`/api/teams/${id}`);
export const getProject = (id: string) => getJson(`/api/projects/${id}`);
