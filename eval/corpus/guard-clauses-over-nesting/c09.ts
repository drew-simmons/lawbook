export function findClosing(tokens: string[], start: number): number {
  let depth = 0;
  let index = start;
  while (index < tokens.length) {
    const token = tokens[index];
    if (token === "(") {
      depth += 1;
    } else {
      if (token === ")") {
        if (depth === 0) {
          if (index > start) {
            return index;
          }
        }
        depth -= 1;
      }
    }
    index += 1;
  }
  return -1;
}
