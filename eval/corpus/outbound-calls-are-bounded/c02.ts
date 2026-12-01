export async function publishEvent(bus: Bus, event: object): Promise<void> {
  while (true) {
    try {
      await bus.publish(event);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
}

interface Bus { publish(event: object): Promise<void> }
