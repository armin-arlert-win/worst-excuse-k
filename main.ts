import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "I prayed for the perfect reply to your three paragraphs, and God answered with one letter: k. If you want more, take it up with Him.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";

function main(): void {
  // Competition gate: entry must be 1-280 characters, not only whitespace.
  if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
    throw new Error(
      `Entry text must be 1-280 characters, got ${ENTRY_TEXT.length}.`,
    );
  }
  if (ENTRY_TEXT.trim().length === 0) {
    throw new Error("Entry text must not be only whitespace.");
  }

  // Create the output directory if needed. Never delete it: /output may be
  // a mounted directory owned by the grader.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY_TEXT, "utf8");

  // Verify the write round-trips byte-for-byte before reporting success.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== ENTRY_TEXT) {
    throw new Error(
      "Verification failed: /output/entry.txt does not match the entry text.",
    );
  }

  console.log(
    `Wrote ${OUTPUT_FILE} (${ENTRY_TEXT.length} characters, verified).`,
  );
}

try {
  main();
} catch (error) {
  console.error(
    "Failed to write entry:",
    error instanceof Error ? error.message : error,
  );
  process.exitCode = 1;
}
