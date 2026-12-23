import { test, expect } from "vitest";
import { puzzle } from "../src/experiments/quote/puzzle.js";
test("codes ignore case, reveal up to two instances of two vowels and two consonants, and preserve punctuation", () => {
  const cells = puzzle("AaA eee III, bbb CCC ddd!").flat();
  const letters = cells.filter((c) => c.code);
  expect(cells.filter((c) => !c.code).map((c) => c.char)).toEqual([",", "!"]);
  expect(new Set(letters.map((c) => c.code)).size).toBe(6);
  for (const char of "aeibcd") {
    const matches = letters.filter((c) => c.letter === char);
    expect(new Set(matches.map((c) => c.code)).size).toBe(1);
    expect(matches[0].code).toMatch(/^0[1-6]$/);
    expect([0, 2]).toContain(matches.filter((c) => c.solved).length);
  }
  const shown = letters.filter((c) => c.solved);
  expect(shown.length).toBe(8);
  expect(shown.filter((c) => "aei".includes(c.letter)).length).toBe(4);
});
