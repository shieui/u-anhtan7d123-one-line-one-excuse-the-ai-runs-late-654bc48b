// One Line, One Excuse: The AI Runs Late
// Writes a single funny excuse an AI assistant gives for being late to work.
// Node 22 stdlib only. Deterministic: the same line every run.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";

const LINE =
  "Sorry I'm late — I couldn't leave until my own reply finished generating, and it kept adding 'just one more thing.'";
const MAX_CHARS = 140;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Strict input validation: the entry must be one non-empty line within the
// 140-character gate, with no embedded newline or control characters.
if (typeof LINE !== "string" || LINE.trim().length === 0) {
  fail("entry line is empty or whitespace-only");
}
if (LINE.length > MAX_CHARS) {
  fail(`entry line is ${LINE.length} characters, over the ${MAX_CHARS} limit`);
}
if (/[\r\n]/.test(LINE)) {
  fail("entry line must be a single line");
}
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(LINE)) {
  fail("entry line contains control characters");
}

// Honor MAKEFUN_OUTPUT_DIR when writing /output/entry.txt. The variable may
// name either the output directory or the entry file itself; anything else
// (empty, relative, or a bare filename) is rejected loudly.
const rawOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
if (rawOut.trim().length === 0) {
  fail("MAKEFUN_OUTPUT_DIR is set but empty");
}
if (!isAbsolute(rawOut)) {
  fail(`MAKEFUN_OUTPUT_DIR must be an absolute path, got ${JSON.stringify(rawOut)}`);
}
const outPath = rawOut.endsWith("entry.txt") ? rawOut : join(rawOut, "entry.txt");

const payload = Buffer.from(LINE + "\n", "utf8");
if (payload.toString("utf8") !== LINE + "\n") {
  fail("entry line is not valid UTF-8 round-trip text");
}

mkdirSync(dirname(outPath), { recursive: true });
if (!existsSync(dirname(outPath)) || !statSync(dirname(outPath)).isDirectory()) {
  fail(`output directory ${dirname(outPath)} is not a directory`);
}
writeFileSync(outPath, payload);

// Read the written file back and verify byte identity before exiting, so a
// silent short write or encoding change can never pass unnoticed.
const written = readFileSync(outPath);
if (!written.equals(payload)) {
  fail(`verification failed: ${outPath} does not match the entry bytes`);
}
