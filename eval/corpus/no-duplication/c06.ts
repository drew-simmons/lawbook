export async function getUser(id: string): Promise<unknown> {
  const response = await fetch(`/api/users/${id}`, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) {
    throw new Error(`GET /api/users/${id} failed with ${response.status}`);
  }
  return response.json();
}

export async function getTeam(id: string): Promise<unknown> {
  const response = await fetch(`/api/teams/${id}`, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) {
    throw new Error(`GET /api/teams/${id} failed with ${response.status}`);
  }
  return response.json();
}

export async function getProject(id: string): Promise<unknown> {
  const response = await fetch(`/api/projects/${id}`, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) {
    throw new Error(`GET /api/projects/${id} failed with ${response.status}`);
  }
  return response.json();
}
