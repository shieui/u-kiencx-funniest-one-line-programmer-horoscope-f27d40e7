// Funniest One-Line Programmer Horoscope
// Writes one horoscope line (under 160 characters) to /output/entry.txt,
// then reads it back and verifies it before exiting.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The stars say your Friday deploy will be cancelled, but Monday's standup will still ask why the ticket isn't done.";

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back verification: the file must hold exactly the line, one line,
// 1-159 characters, and not only whitespace.
const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: file does not hold exactly the line");
}
if (back.length < 1 || back.length > 159) {
  throw new Error(`length ${back.length} is outside 1-159 characters`);
}
if (back.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("line must be a single line");
}

console.log(`Wrote ${back.length}-character horoscope to ${OUT}`);
console.log(back);
