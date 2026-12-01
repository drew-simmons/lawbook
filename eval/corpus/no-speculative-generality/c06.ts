export interface Parser<T> { parse(text: string): T }

export abstract class ParserFactory<T> {
  abstract create(): Parser<T>;
}

class JsonParser implements Parser<unknown> {
  parse(text: string): unknown {
    return JSON.parse(text);
  }
}

export class JsonParserFactory extends ParserFactory<unknown> {
  create(): Parser<unknown> {
    return new JsonParser();
  }
}

export function parseBody(text: string): unknown {
  return new JsonParserFactory().create().parse(text);
}
