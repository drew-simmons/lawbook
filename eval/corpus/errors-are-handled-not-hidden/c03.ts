export async function getUser(db: Db, id: string): Promise<User | null> {
  try {
    const rows = await db.query<User>("select * from users where id = $1", [id]);
    return rows[0]!;
  } catch {
    return null;
  }
}

interface User { id: string; email: string }
interface Db { query<T>(sql: string, args: unknown[]): Promise<T[]> }
