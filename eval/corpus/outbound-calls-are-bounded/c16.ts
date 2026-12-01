export async function transfer(pool: Pool, from: string, to: string, cents: number): Promise<void> {
  const conn = await pool.connect();
  try {
    await conn.query("begin");
    await conn.query("update accounts set balance = balance - $1 where id = $2", [cents, from]);
    await conn.query("update accounts set balance = balance + $1 where id = $2", [cents, to]);
    await conn.query("commit");
  } catch (error) {
    await conn.query("rollback");
    throw error;
  } finally {
    conn.release();
  }
}

interface Conn { query(sql: string, args?: unknown[]): Promise<unknown>; release(): void }
interface Pool { connect(): Promise<Conn> }
