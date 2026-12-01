export interface ResizeOptions {
  width: number;
  height: number;
  kernel: "lanczos3" | "cubic" | "nearest";
  tileSize: number;
  workerThreads: number;
  useSimd: boolean;
  bufferPoolBytes: number;
  premultiplyAlpha: boolean;
}

export async function resize(image: Uint8Array, options: ResizeOptions): Promise<Uint8Array> {
  const scale = Math.min(options.width, options.height);
  return image.slice(0, scale * options.tileSize);
}
