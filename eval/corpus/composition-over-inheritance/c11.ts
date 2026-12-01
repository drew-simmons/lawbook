export interface Transport { send(to: string, body: string): Promise<void> }

export class Notifier {
  constructor(private readonly transport: Transport) {}

  notify(user: string, message: string): Promise<void> {
    return this.transport.send(user, message);
  }
}
