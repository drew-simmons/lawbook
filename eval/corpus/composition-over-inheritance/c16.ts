import { Transform, type TransformCallback } from "node:stream";

export class UpperCase extends Transform {
  override _transform(chunk: Buffer, _encoding: BufferEncoding, done: TransformCallback): void {
    done(null, chunk.toString("utf8").toUpperCase());
  }
}
