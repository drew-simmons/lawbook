import { createReadStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

const UPLOAD_TIMEOUT_MS = 60_000;

export async function uploadLog(path: string, sink: NodeJS.WritableStream): Promise<void> {
  await pipeline(createReadStream(path), createGzip(), sink, { signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS) });
}
