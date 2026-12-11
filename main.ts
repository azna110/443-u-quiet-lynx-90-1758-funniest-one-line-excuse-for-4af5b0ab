import { mkdirSync, writeFileSync } from "node:fs";

// Funniest one-line excuse for being late: a staring contest with a goose.
// No traffic, no alarm, no cat — just an opponent who refused to blink,
// and who is still standing there, gloating.
const excuse =
  "I lost a staring contest with a goose on a zebra crossing. The goose is still there, gloating.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
