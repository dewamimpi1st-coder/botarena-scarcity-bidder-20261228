// BotArena bidding note: capacity is the scarce resource (24 units for 30
// orders), so this strategy prices it. It passes when no valid bid exists
// (ceiling not above the 3-per-unit cost, or size above capacity left),
// passes very thin orders early while capacity is tight, and otherwise bids
// cost plus a scarcity-scaled share of the headroom up to the ceiling: the
// scarcer capacity is against the orders left, the larger the share. Seat 2
// shades one point lower because seat 1 wins ties. Pure integer arithmetic,
// no randomness, no clock: the same input always yields the same answer.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
let inputName = "";
for (const name of readdirSync(inputDir)) {
  if (name.endsWith(".in")) inputName = name;
}
if (!inputName) throw new Error("no input file");
const lines = readFileSync(inputDir + "/" + inputName, "utf8").trim().split("\n");
const count = Number(lines[0]);
const answers: string[] = [];

for (let i = 1; i <= count; i++) {
  const parts = lines[i].split(" ").map(Number);
  const order = parts[0];
  const size = parts[1];
  const ceiling = parts[2];
  const capacity = parts[3];
  const seat = parts[4];
  const cost = 3 * size;
  const headroom = ceiling - cost;
  if (size > capacity || headroom < 1) {
    answers.push("pass");
    continue;
  }
  if (headroom * 5 < size * 4 && order < 24 && capacity < 16) {
    answers.push("pass");
    continue;
  }
  const ordersLeft = 31 - order;
  const share = Math.min(1000, Math.floor((1000 * capacity) / (3 * ordersLeft)));
  const scarcity = 1000 - share;
  const permille = 550 + Math.floor((350 * scarcity) / 1000);
  let bid = cost + Math.ceil((headroom * permille) / 1000);
  if (seat === 2) bid -= 1;
  if (bid < cost + 1) bid = cost + 1;
  if (bid > ceiling) bid = ceiling;
  answers.push(String(bid));
}

writeFileSync(outputDir + "/" + inputName.replace(/\.in$/, ".out"), answers.join("\n") + "\n");
