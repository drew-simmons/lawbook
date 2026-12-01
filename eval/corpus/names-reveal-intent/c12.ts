export function reverseWords(sentence: string): string {
  const words = sentence.split(" ");
  const reversed: string[] = [];
  for (let i = words.length - 1; i >= 0; i -= 1) {
    reversed.push(words[i]!);
  }
  return reversed.join(" ");
}
