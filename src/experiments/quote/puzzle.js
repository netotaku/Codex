// Adapted from netotaku/quote. Each occurrence is guessed independently.
export function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function puzzle(text) {
  const letters = shuffle(new Set(text.toLowerCase().match(/[a-z]/g)));
  const codes = new Map(
    letters.map((letter, i) => [letter, String(i + 1).padStart(2, "0")]),
  );
  const starters = [
    ...letters.filter((c) => "aeiou".includes(c)).slice(0, 2),
    ...letters.filter((c) => !"aeiou".includes(c)).slice(0, 2),
  ];
  const remaining = new Map(starters.map((c) => [c, 2]));
  let index = 0;
  return text
    .trim()
    .split(/\s+/)
    .map((word) =>
      Array.from(word, (char) => {
        const letter = char.toLowerCase();
        const code = codes.get(letter);
        if (!code) return { char };
        const count = remaining.get(letter) || 0;
        if (count) remaining.set(letter, count - 1);
        return {
          index: index++,
          letter,
          code,
          solved: count > 0,
          wrong: false,
        };
      }),
    );
}
