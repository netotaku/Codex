import { test, expect } from "vitest";
import { createHash } from "node:crypto";
import data from "../src/experiments/cookbook/data/recipes.js";
import { build } from "../src/experiments/cookbook/lib/calculations.js";
import { receipt } from "../src/experiments/cookbook/lib/export.js";
test("original recipe outputs including defaults, limits and substitutions", () => {
  expect(Object.keys(data)).toHaveLength(79);
  const outputs = [];
  for (const [key, d] of Object.entries(data)) {
    const variants = [d.defaults];
    for (const [id, , min, max] of d.fields)
      for (const choice of Array.isArray(min) ? min : [min, max])
        variants.push({ ...d.defaults, [id]: choice });
    for (const a of variants) {
      const result = build(key, a);
      outputs.push(result);
      expect(receipt(d.title, result)).toEqual([
        d.title,
        result.meta,
        "",
        "INGREDIENTS",
        ...result.ingredients.map((i) => "[ ] " + i),
        "",
        "METHOD",
        ...result.steps.map((s, i) => i + 1 + ". " + s),
      ]);
    }
  }
  expect(
    createHash("sha256").update(JSON.stringify(outputs)).digest("hex"),
  ).toBe("fb96ffe0e853b4f697b8e5383df442f7611e938202ecf90b180dce06a6c73fc4");
});
