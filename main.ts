// Iced matcha latte, weighed in grams. The recipe is assembled from
// ingredient weights and method steps so the ratios stay easy to tune.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const grams = {
  matcha: 4,
  water: 60,
  milk: 180,
  honey: 12,
  ice: 90,
};
const waterTempC = 75;

const ingredientLine =
  `${grams.matcha} g ceremonial matcha, ${grams.water} g water at ${waterTempC}°C, ` +
  `${grams.milk} g cold milk, ${grams.honey} g honey, ${grams.ice} g ice.`;

const method = [
  "1. Sift matcha into a bowl, add water, whisk in a fast W motion 20 seconds until glossy foam forms.",
  "2. Stir honey into the cold milk until dissolved.",
  "3. Fill a glass with ice, pour in the milk, then float the matcha slowly over a spoon's back for clean layers.",
];

const tip =
  "Tip: water over 80°C scalds matcha bitter; 75°C and a 1:15 matcha-to-water ratio keep it sweet and bright green.";

const recipe = [
  "Iced Matcha Latte (one 350 g glass)",
  ingredientLine,
  ...method,
  tip,
].join("\n");

if (recipe.length > 500) {
  throw new Error(`recipe is ${recipe.length} characters, over the 500 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(`wrote ${recipe.length} characters`);
