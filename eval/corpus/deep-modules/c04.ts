import type { Pool, QueryResult } from "pg";

export async function activeUsers(pool: Pool, since: Date): Promise<QueryResult<{ id: string; email: string }>> {
  return pool.query("select id, email from users where last_seen > $1", [since]);
}
