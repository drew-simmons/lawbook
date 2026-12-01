class HttpHelpers {
  protected json(body: unknown, status = 200): Response {
    return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
  }

  protected notFound(what: string): Response {
    return this.json({ error: `${what} not found` }, 404);
  }
}

export class UserController extends HttpHelpers {
  constructor(private readonly users: Map<string, { name: string }>) {
    super();
  }

  show(id: string): Response {
    const user = this.users.get(id);
    return user ? this.json(user) : this.notFound(`user ${id}`);
  }
}
