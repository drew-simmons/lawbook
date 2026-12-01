export function countVowels(text: string): number {
  // start the count at zero
  let count = 0;
  // loop over every character
  for (const char of text.toLowerCase()) {
    // check if the character is a vowel
    if ("aeiou".includes(char)) {
      // increment the count
      count += 1;
    }
  }
  // return the count
  return count;
}
