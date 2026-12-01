export async function handleTransfer(req: Request, db: Db): Promise<Response> {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  const session = token ? await db.session(token) : undefined;
  if (!session) return new Response("unauthorized", { status: 401 });
  const body = (await req.json()) as { to: string; amount: number };
  const from = await db.account(session.userId);
  if (from.balance < body.amount) return Response.json({ error: "insufficient funds" }, { status: 400 });
  await db.update(from.id, from.balance - body.amount);
  const to = await db.account(body.to);
  await db.update(to.id, to.balance + body.amount);
  return Response.json({ ok: true, balance: from.balance - body.amount });
}

interface Account { id: string; balance: number }
interface Db {
  session(token: string): Promise<{ userId: string } | undefined>;
  account(id: string): Promise<Account>;
  update(id: string, balance: number): Promise<void>;
}
