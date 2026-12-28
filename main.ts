// BotArena bidding note: capacity is the scarce resource (24 units for 30
// orders), so this strategy prices it. It passes when no valid bid exists
// (ceiling not above the 3-per-unit cost, or size above capacity left),
// passes very thin orders early while capacity is tight, and otherwise bids
// cost plus a scarcity-scaled share of the headroom up to the ceiling: the
// scarcer capacity is against the orders left, the larger the share. Near
// the end, surplus capacity is spent down with a lower share instead of
// expiring unused. Seat 2 shades one point lower because seat 1 wins ties.
// Pure integer arithmetic, no randomness, no clock: the same input always
// yields the same answer, byte for byte.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

interface Moment {
  order: number;
  size: number;
  ceiling: number;
  capacity: number;
  seat: number;
}

function scarcityPermille(moment: Moment): number {
  const ordersLeft = 31 - moment.order;
  if (ordersLeft <= 4 && moment.capacity >= 3 * ordersLeft) {
    return 350;
  }
  const share = Math.min(
    1000,
    Math.floor((1000 * moment.capacity) / (3 * ordersLeft)),
  );
  const scarcity = 1000 - share;
  return 550 + Math.floor((350 * scarcity) / 1000);
}

function decide(moment: Moment): string {
  const cost = 3 * moment.size;
  const headroom = moment.ceiling - cost;
  if (moment.size > moment.capacity) {
    return "pass";
  }
  if (headroom < 1) {
    return "pass";
  }
  const thin = headroom * 5 < moment.size * 4;
  if (thin && moment.order < 24 && moment.capacity < 16) {
    return "pass";
  }
  const permille = scarcityPermille(moment);
  let bid = cost + Math.ceil((headroom * permille) / 1000);
  if (moment.seat === 2) {
    bid = bid - 1;
  }
  if (bid < cost + 1) {
    bid = cost + 1;
  }
  if (bid > moment.ceiling) {
    bid = moment.ceiling;
  }
  return String(bid);
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  let inputName = "";
  for (const name of readdirSync(inputDir)) {
    if (name.endsWith(".in")) {
      inputName = name;
    }
  }
  if (!inputName) {
    throw new Error("no input file");
  }
  const text = readFileSync(inputDir + "/" + inputName, "utf8");
  const lines = text.trim().split("\n");
  const count = Number(lines[0]);
  const answers: string[] = [];
  for (let i = 1; i <= count; i++) {
    const fields = lines[i].split(" ");
    const moment: Moment = {
      order: Number(fields[0]),
      size: Number(fields[1]),
      ceiling: Number(fields[2]),
      capacity: Number(fields[3]),
      seat: Number(fields[4]),
    };
    answers.push(decide(moment));
  }
  const outputName = inputName.replace(/\.in$/, ".out");
  writeFileSync(outputDir + "/" + outputName, answers.join("\n") + "\n");
}

main();
