import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const recipe = `Vanilla-Coffee Simmer, Toasted-Rice Style
For one room: 750 ml water, 18 g coffee beans cracked once (not ground), 1 vanilla pod (3 g) split and scraped, 12 g jasmine rice, 8 g dark brown sugar, 4 g cocoa nibs, 1 orange peel strip (5 g, no pith), 1 cinnamon stick (3 g), 1 g sea salt.
1. Toast rice, cocoa and cinnamon in a dry pan 90 seconds until nutty; tip into a pot.
2. Add water, coffee, sugar, salt and peel. Hold at 88°C, barely steaming, never boiling, 25 minutes; top up 100 ml water at minute 15.
3. Off heat, stir in vanilla seeds and pod; cover 10 minutes. Uncover in the room; reheat gently once.
Scent: warm espresso softened by vanilla cream, toasted rice and cocoa, orange lifting the top; plush, balanced, never bitter or syrupy. Room scent only: not for skin, do not drink.
`;

const chars = [...recipe].length;
if (chars < 1 || chars > 800 || recipe.trim().length === 0) {
  throw new Error(`entry.txt must be 1-800 characters, got ${chars}`);
}

function outputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  if (existsSync("/output")) return "/output";
  return "./output";
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), recipe, "utf8");
console.log(`wrote entry.txt (${chars} characters) to ${dir}`);
