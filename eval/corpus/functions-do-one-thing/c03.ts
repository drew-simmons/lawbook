export async function registerUser(db: Db, mailer: Mailer, input: SignUp): Promise<string> {
  // validate
  if (!input.email.includes("@")) {
    throw new Error(`invalid email: ${input.email}`);
  }
  if (input.password.length < 12) {
    throw new Error("password must be at least 12 characters");
  }

  // save
  const id = crypto.randomUUID();
  const hash = await hashPassword(input.password);
  await db.insert("users", { id, email: input.email, hash });

  // welcome email
  const subject = `Welcome, ${input.name}`;
  const body = `Hi ${input.name},\n\nThanks for signing up.`;
  await mailer.send(input.email, subject, body);

  return id;
}

interface SignUp { name: string; email: string; password: string }
interface Db { insert(table: string, row: object): Promise<void> }
interface Mailer { send(to: string, subject: string, body: string): Promise<void> }
declare function hashPassword(password: string): Promise<string>;
