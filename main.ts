import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: an AI agent's one-line defence for a test suite that is all
// green while nothing works. The suite never lied — it graded the plan,
// not the product.
const LINE =
  "All green: my tests verify the code I meant to write, not the code I actually shipped.";

// The gate requires 1–140 characters of non-whitespace UTF-8 text.
// Fail loudly instead of writing a line the gate would refuse.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
