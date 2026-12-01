export async function fetchRepo(owner: string, name: string): Promise<unknown> {
  const response = await fetch(`https://api.github.example.com/v3/repos/${owner}/${name}`, {
    headers: { accept: "application/vnd.github+json" },
  });
  return response.json();
}

export async function fetchIssues(owner: string, name: string): Promise<unknown> {
  const response = await fetch(`https://api.github.example.com/v3/repos/${owner}/${name}/issues`);
  return response.json();
}
