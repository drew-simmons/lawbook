export interface LoggerOptions { level: "debug" | "info" | "warn"; prefix: string }

const ORDER = ["debug", "info", "warn"] as const;

export function makeLogger(options: LoggerOptions): (level: LoggerOptions["level"], message: string) => void {
  return (level, message) => {
    if (ORDER.indexOf(level) >= ORDER.indexOf(options.level)) {
      console.log(`${options.prefix} ${level}: ${message}`);
    }
  };
}
