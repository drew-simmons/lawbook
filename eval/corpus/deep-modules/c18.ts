/** Wraps `text` at `width` columns, breaking only at spaces and keeping words whole. */
export function wrap(text: string, width: number): string {
  return text.split("\n").map((paragraph) => wrapParagraph(paragraph, width)).join("\n");
}

function wrapParagraph(paragraph: string, width: number): string {
  const lines: string[] = [];
  let line = "";
  for (const word of paragraph.split(" ")) {
    if (line && line.length + word.length + 1 > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  return [...lines, line].join("\n");
}
