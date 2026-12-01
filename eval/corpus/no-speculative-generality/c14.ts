import { Transform, type TransformCallback } from "node:stream";

export class LineCounter extends Transform {
  lines = 0;

  override _transform(chunk: Buffer, _encoding: BufferEncoding, done: TransformCallback): void {
    this.lines += chunk.toString("utf8").split("\n").length - 1;
    done(null, chunk);
  }
}
