export function collectWarnings(modules: Module[]): string[] {
  const warnings: string[] = [];
  modules.forEach((mod) => {
    if (mod.enabled) {
      mod.parts.forEach((part) => {
        if (part.deprecated) {
          part.callers.forEach((caller) => {
            warnings.push(`${caller} uses deprecated ${mod.name}/${part.name}`);
          });
        }
      });
    }
  });
  return warnings;
}

interface Part { name: string; deprecated: boolean; callers: string[] }
interface Module { name: string; enabled: boolean; parts: Part[] }
