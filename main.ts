import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for a missed deadline (capped at 200 chars by the gate).
const line =
  "I finished it on time, I just forgot 'finished' includes the part where you can see it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
