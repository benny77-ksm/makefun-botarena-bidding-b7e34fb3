// BotArena bidding strategy note:
// Cost is 3 points per capacity unit, so the cheapest valid bid for an
// order of size s is 3 * s + 1. The bot bids whenever a valid bid exists:
// the order fits in the capacity left (size <= capacity) and the cheapest
// valid bid does not exceed the price ceiling (3 * s + 1 <= ceiling).
// Where no valid bid exists (ceiling at or below cost, or the order larger
// than the capacity left) it passes, as the rules require.
//
// The bid starts at that cheapest valid price and is shaded up a little
// when capacity runs scarce (at most 12 units left: +1, at most 6: +2),
// pricing the last units higher; from seat 2, which loses equal bids, it
// shades one point back down to break ties. The shaded bid is clamped into
// [3 * s + 1, ceiling], so it is valid by construction on every moment
// where the bot bids at all. The decision depends only on the numbers on
// the moment's own line, uses no randomness and no clock, so two runs on
// the same input write byte-identical answers.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputFile = readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (!inputFile) {
  throw new Error("no .in file in input directory");
}
const id = inputFile.slice(0, -".in".length);

const text = readFileSync(join(inputDir, inputFile), "utf8");
const lines = text.split("\n");
const n = Number(lines[0]);

const answers: string[] = [];
for (let i = 0; i < n; i++) {
  const parts = lines[i + 1].trim().split(/\s+/).map(Number);
  const size = parts[1];
  const ceiling = parts[2];
  const capacity = parts[3];
  const seat = parts[4];
  const cheapest = 3 * size + 1;
  if (size <= capacity && cheapest <= ceiling) {
    const scarcityLift = capacity <= 6 ? 2 : capacity <= 12 ? 1 : 0;
    const seatShade = seat === 2 ? 1 : 0;
    const shaded = cheapest + scarcityLift - seatShade;
    const bid = Math.min(ceiling, Math.max(cheapest, shaded));
    answers.push(String(bid));
  } else {
    answers.push("pass");
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, id + ".out"), answers.join("\n") + "\n");
