import data from "../data/recipes.js";
const info = {
  banana: {
    prep: "15 min",
    cook: "45–60 min",
    total: "60–75 min",
    difficulty: "Easy",
    profile: "Sweet treat",
    effort: "Low",
    cost: "Low",
    keeping: "Freezes well",
  },
  curry: {
    prep: "10 min",
    cook: "25 min",
    total: "35 min",
    difficulty: "Easy",
    profile: "Protein-rich; rich sauce",
    effort: "Low",
    cost: "Moderate",
    keeping: "Freezes well",
  },
};
for (const [id, d] of Object.entries(data)) {
  if (d.ingredients)
    info[id] = {
      prep: d.prep + " min",
      cook: d.cook + " min",
      total: d.prep + d.cook + " min",
      difficulty: "Easy",
      profile: d.profile,
    };
}
const round = (n) => Math.max(5, Math.round(n / 5) * 5);
function build(key, a) {
  let n = +a.amount;
  const d = data[key];
  if (d.ingredients) {
    const ingredients = d.ingredients.map(([q, u], i) => {
      if (i === d.swapIndex) u = a.swap;
      return (
        Number(((q * n) / d.servings).toFixed(2)) +
        (u.startsWith("g ") || u.startsWith("ml ") ? "" : " ") +
        u
      );
    });
    return {
      meta: info[key].prep + " prep · " + info[key].cook + " cook/chill",
      ingredients,
      steps: [
        ...d.steps.map((s) =>
          s.replace(/\{(\d+)\}/g, (_, i) => ingredients[+i]),
        ),
        ...(d.arfid && a.presentation === "Separate components"
          ? [
              "Where practical, keep toppings, sauces and sides separate before plating; use familiar brands and preferred textures.",
            ]
          : []),
      ],
    };
  }
  if (key === "banana") {
    let f = n / 3,
      b = n + " ripe bananas",
      fl =
        round(225 * f) +
        "g " +
        (a.flour === "self" ? "self-raising" : "plain") +
        " flour",
      fat =
        a.fat === "butter"
          ? round(100 * f) + "g softened butter"
          : round(80 * f) + "ml vegetable oil",
      s = round(100 * f) + "g sugar",
      e = Math.max(1, Math.round(2 * f)) + " eggs",
      p = +(2 * f).toFixed(2) + " tsp baking powder",
      x = a.extra === "none" ? "" : round(75 * f) + "g " + a.extra;
    return {
      meta: "Prep 15 mins · Bake 45–60 mins · 160°C fan / 180°C conventional",
      ingredients: [
        b,
        fl,
        fat,
        s,
        e,
        ...(a.flour === "plain" ? [p] : []),
        ...(x ? [x] : []),
      ],
      steps: [
        "Heat oven to 160°C fan / 180°C conventional. Line suitable loaf tins; fill no more than two-thirds.",
        "Mash " + b + ".",
        "Whisk " + fat + " with " + s + ", then beat in " + e + ".",
        "Fold in " +
          fl +
          (a.flour === "plain" ? " and " + p : "") +
          ". Stir in mashed bananas." +
          (x ? " Fold in " + x + "." : ""),
        "Bake 45–60 minutes, checking earlier for small loaves. A skewer should come out without wet batter.",
      ],
    };
  }
  let f = n / 500,
    c = n + "g diced chicken",
    p = round(60 * f) + "g " + a.paste + " curry paste",
    o = round(150 * f) + "g chopped onion",
    oil = round(15 * f) + "ml oil",
    l = round((a.liquid === "coconut milk" ? 400 : 200) * f) + "ml " + a.liquid,
    w = round(150 * f) + "ml water",
    extra = a.liquid === "coconut milk" ? [] : [w];
  return {
    meta: "Prep 10 mins · Cook about 25 mins",
    ingredients: [c, p, o, oil, l, ...extra],
    steps: [
      "Heat " + oil + " and soften " + o + " for 5 minutes.",
      "Stir in " + p + " for 1 minute. Add " + c + " and coat.",
      "Add " +
        l +
        (extra.length ? " and " + w : "") +
        ". Simmer until chicken reaches 75°C at the centre.",
      "Taste and adjust seasoning.",
    ],
  };
}
function highlightMeasurements(step, ingredients) {
  const escapeHTML = (value) =>
    value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const escapeRegex = (value) =>
    Array.from(value, (c) =>
      ("^$.*+?()[]{}|" + String.fromCharCode(92)).includes(c)
        ? String.fromCharCode(92) + c
        : c,
    ).join("");
  const quantities = ingredients
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map(escapeRegex);
  const units = "(?:kg|g|ml|l|tbsp|tsp|minutes?|mins?|hours?|°C|cm|seconds?)";
  const pattern = new RegExp(
    quantities
      .concat([
        "\\d+(?:[.,]\\d+)?(?:[–-]\\d+(?:[.,]\\d+)?)?\\s*" + units + "(?![a-z])",
      ])
      .join("|"),
    "gi",
  );
  let result = "",
    last = 0;
  for (const match of step.matchAll(pattern)) {
    result +=
      escapeHTML(step.slice(last, match.index)) +
      '<strong class="method__measurement">' +
      escapeHTML(match[0]) +
      "</strong>";
    last = match.index + match[0].length;
  }
  return result + escapeHTML(step.slice(last));
}

export { info, build, highlightMeasurements };
