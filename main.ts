// The 3AM Commit Message — make.fun entry.
// Writes one commit-message line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const setup =
  "fix: reverted my 3am fix that fixed my 2am fix that broke my 1am fix";
const punchline = "which was fixing a typo I made at midnight";

const LINE = `${setup}, ${punchline}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
