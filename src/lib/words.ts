const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** Spell out a small count: 6 becomes "six", or "Six" at the start of a sentence. */
export function numberWord(n: number, capital = false) {
  const word = words[n] ?? String(n);
  return capital ? word.charAt(0).toUpperCase() + word.slice(1) : word;
}

/** "four research projects", "one systems build". */
export const countOf = (n: number, noun: string, capital = false) => `${numberWord(n, capital)} ${noun}${n === 1 ? "" : "s"}`;
