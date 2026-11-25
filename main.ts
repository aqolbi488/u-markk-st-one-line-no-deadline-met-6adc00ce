import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for a missed deadline (capped at 200 chars by the gate).
const line =
  "I did meet the deadline — just in the timezone where it's still Tuesday, so technically I'm early.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
