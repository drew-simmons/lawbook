export class Animal {
  constructor(readonly name: string) {}
  speak(): string {
    return "...";
  }
}

export class Mammal extends Animal {
  readonly warmBlooded = true;
}

export class Dog extends Mammal {
  override speak(): string {
    return "woof";
  }
}

export class Puppy extends Dog {
  override speak(): string {
    return "yip";
  }
}
