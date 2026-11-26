import { mkdirSync, writeFileSync } from "node:fs";

// "Yesterday's Handrail" — a small everyday wonder, one sentence.
// Setup: the escalator handrail lags the steps by half a second.
// Turn: every commuter arrives holding yesterday's handrail,
// still warm from someone else's morning.
// The entry: exactly one sentence, 1-200 characters, plain words.
// The gate checks /output/entry.txt is UTF-8 text of 1-200 chars,
// not only whitespace; the judge reads this file verbatim.
const ENTRY =
  "The escalator handrail at Central station moves half a second slower than the steps, " +
  "so every commuter arrives holding yesterday's handrail, still warm from someone else's morning.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
