// The Monday Morning Commit Message — make.fun program/v1 entry.
//
// Writes one single-sentence git commit message to /output/entry.txt:
// the funniest explanation of why production broke on Monday morning.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix: prod broke Monday because Friday's hotfix silenced the alerts by deleting the error log, so prod spent the whole weekend quietly on fire";

mkdirSync("/output", { recursive: true });

// Guard the gate at runtime: the sealed scorer only accepts UTF-8 text
// of 1 to 200 characters that is not only white space. Fail loudly here
// rather than shipping an entry the judge never sees.
if (ENTRY.length < 1 || ENTRY.length > 200 || !/\S/.test(ENTRY)) {
  throw new Error(`entry violates the 1-200 char gate (${ENTRY.length} chars)`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single sentence on one line");
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
