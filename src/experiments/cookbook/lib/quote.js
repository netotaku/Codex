(() => {
  const quote = document.getElementById("daily-quote");
  if (!quote) return;
  const starts = [
    "Make time to",
    "Find a moment to",
    "Give yourself permission to",
    "Choose today to",
    "Remember to",
  ];
  const habits = [
    "enjoy a nourishing meal",
    "move in a way you enjoy",
    "drink some water",
    "rest when you need it",
    "cook something colourful",
    "eat slowly and enjoy it",
    "step outside for fresh air",
    "share a meal",
    "try a new vegetable",
    "make tomorrow easier",
    "listen to your body",
    "take a break",
    "celebrate small progress",
  ];
  const ends = [
    "Small steps count.",
    "Every day is a fresh start.",
    "Balance matters.",
    "Kindness matters too.",
    "Build habits that last.",
    "Enjoy the process.",
  ];
  function update() {
    const d = new Date(),
      day = Math.floor(
        Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000,
      ),
      i = ((day % 390) + 390) % 390;
    quote.textContent =
      "“" +
      starts[i % 5] +
      " " +
      habits[Math.floor(i / 5) % 13] +
      ". " +
      ends[Math.floor(i / 65)] +
      "”";
  }
  update();
  setInterval(update, 30000);
})();
