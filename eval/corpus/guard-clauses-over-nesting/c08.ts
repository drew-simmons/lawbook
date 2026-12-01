export async function syncAccounts(client: Client, ids: string[]): Promise<string[]> {
  const failed: string[] = [];
  try {
    const res = await client.fetchAll(ids);
    if (res.ok) {
      for (const account of res.accounts) {
        if (account.dirty) {
          if (account.remoteVersion > account.localVersion) {
            await client.pull(account.id);
          } else {
            await client.push(account.id);
          }
        }
      }
    } else {
      failed.push(...ids);
    }
  } catch {
    failed.push(...ids);
  }
  return failed;
}

interface Account { id: string; dirty: boolean; remoteVersion: number; localVersion: number }
interface Client {
  fetchAll(ids: string[]): Promise<{ ok: boolean; accounts: Account[] }>;
  pull(id: string): Promise<void>;
  push(id: string): Promise<void>;
}
