export async function notify(user: User, event: string, mailer: Mailer, sms: Sms): Promise<void> {
  if (user.prefers === "email") {
    const text = `${event} at ${new Date().toISOString()}`;
    const body = `Hi ${user.name},\n\n${text}\n\nThe Team`;
    await mailer.send(user.email, body);
    await audit(user.id, "notified", text);
  } else {
    const text = `${event} at ${new Date().toISOString()}`;
    const body = `Hi ${user.name},\n\n${text}\n\nThe Team`;
    await sms.send(user.phone, body);
    await audit(user.id, "notified", text);
  }
}

interface User { id: string; name: string; email: string; phone: string; prefers: string }
interface Mailer { send(to: string, body: string): Promise<void> }
interface Sms { send(to: string, body: string): Promise<void> }
declare function audit(user: string, action: string, detail: string): Promise<void>;
