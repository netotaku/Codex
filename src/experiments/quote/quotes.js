// Fetch once during static generation, never from a player's browser.
const fallback = [
  ["A small question can open a very large door.", "Easy Listening"],
  ["Listen for the quiet parts of the day.", "Easy Listening"],
  ["Leave a little room for the unexpected.", "Easy Listening"],
  ["Curiosity is a fine excuse for a long walk.", "Easy Listening"],
  ["The first sketch only needs to start a conversation.", "Easy Listening"],
  ["Every pause gives the next note its shape.", "Easy Listening"],
  ["A good idea can begin with a wrong turn.", "Easy Listening"],
  ["There is more than one way to find your way home.", "Easy Listening"],
].map(([q, a]) => ({ q, a }));

export async function getQuotes() {
  try {
    const response = await fetch("https://zenquotes.io/api/quotes", {
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(String(response.status));
    const batch = await response.json();
    const quotes = batch
      .filter(
        ({ q, a }) =>
          typeof q === "string" &&
          typeof a === "string" &&
          q.length <= 140 &&
          new Set(q.toLowerCase().match(/[a-z]/g)).size > 4,
      )
      .map(({ q, a }) => ({ q, a }));
    if (quotes.length >= 2) return quotes;
  } catch (error) {
    console.warn("Using local Würd puzzles.", error.message);
  }
  return fallback;
}
