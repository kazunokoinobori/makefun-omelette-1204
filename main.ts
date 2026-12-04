// One Pan, One Perfect Omelette — make.fun entry (program/v1).
//
// One complete recipe, 1 to 1000 characters, written to /output/entry.txt.
// The judge weighs completeness (exact amounts, steps, times, heat),
// deliciousness, beginner clarity, inventive variations, and the
// fluffy-and-golden technique.
//
// The recipe: 3 eggs, 15 g cold butter, Gruyere and chives, in a 20 cm pan,
// 4 minutes total, with the heat and timing of every step spelled out.
// The fluffy secret is pulling the pan off the heat 10 seconds early so
// residual heat finishes the eggs glossy instead of rubbery, and the
// variation swaps in smoked salmon and dill or browned mushrooms — both
// workable in an ordinary home kitchen with the same pan.
// Local check: node main.ts writes exactly this 718-character recipe to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `One-pan omelette (serves 1): 3 large eggs, 15 g cold butter, 2 tbsp grated Gruyere, 1 tbsp chopped chives, salt, white pepper.
Beat the eggs 20s with a pinch of salt — just combined, not frothy. Melt the butter in a 20 cm non-stick pan over medium heat until it foams, 1 min, then swirl.
Pour in the eggs; stir slowly with a spatula for 20s until soft curds form, then stop. Tilt the pan, shape a half-moon, 30s. Scatter cheese and chives on one half, fold, slide onto a warm plate. Total 4 min.
Fluffy secret: pull the pan off the heat 10s before the eggs look done — residual heat finishes them glossy, never rubbery. Variation: swap Gruyere for smoked salmon and dill, or mushrooms browned first in the same butter.`;

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, RECIPE, "utf8");
