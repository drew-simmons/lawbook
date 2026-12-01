export function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  for (const char of source) {
    switch (char) {
      case "(":
      case ")":
        tokens.push({ kind: "paren", text: char });
        break;
      case " ":
        break;
      default:
        if (/\d/.test(char)) {
          tokens.push({ kind: "digit", text: char });
        } else {
          tokens.push({ kind: "symbol", text: char });
        }
    }
  }
  return tokens;
}

interface Token { kind: "paren" | "digit" | "symbol"; text: string }
