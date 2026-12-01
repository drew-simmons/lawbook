export interface Env { databaseUrl: string; port: string; logLevel: string }

export function readEnv(source: NodeJS.ProcessEnv = process.env): Env {
  return {
    databaseUrl: source.DATABASE_URL ?? "",
    port: source.PORT ?? "",
    logLevel: source.LOG_LEVEL ?? "",
  };
}
