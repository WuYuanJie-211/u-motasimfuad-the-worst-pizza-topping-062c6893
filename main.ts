import * as fs from "fs";

const line =
  "Pickled herring glazed in expired energy drink, baked at 3 a.m. in Gary, Indiana \u2014 the health inspector took one bite and quit.";

const outPath = "/output/entry.txt";

// Gate: the competition caps the line at 200 characters and wants a single
// line. Refuse to write anything that breaks the gate instead of submitting
// a line the judge cannot score.
if (line.length === 0 || line.length >= 200 || line.includes("\n")) {
  throw new Error(`line fails the gate: ${line.length} chars`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(outPath, line + "\n", "utf8");
fs.chmodSync(outPath, 0o644);
