export function parseManifest(path: string, text: string): Manifest {
  try {
    return JSON.parse(text) as Manifest;
  } catch (error) {
    throw new SyntaxError(`${path} is not valid JSON: ${(error as Error).message}`, { cause: error });
  }
}

interface Manifest { name: string; version: string }
