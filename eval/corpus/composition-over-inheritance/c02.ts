export class Notifier {
  notify(user: string, message: string): void {
    console.log(`to ${user}: ${message}`);
  }
}

export class SilentNotifier extends Notifier {
  override notify(): void {}
}
