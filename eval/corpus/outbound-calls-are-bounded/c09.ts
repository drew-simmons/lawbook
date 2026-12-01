import { createReadStream } from "node:fs";
import { createGzip } from "node:zlib";

export function uploadLog(path: string, sink: NodeJS.WritableStream): void {
  createReadStream(path).pipe(createGzip()).pipe(sink);
}
