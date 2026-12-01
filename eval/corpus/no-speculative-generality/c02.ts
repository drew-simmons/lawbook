export interface IGreetingProvider {
  greet(name: string): string;
}

export class GreetingProvider implements IGreetingProvider {
  greet(name: string): string {
    return `Hello, ${name}`;
  }
}

export const greeter: IGreetingProvider = new GreetingProvider();
