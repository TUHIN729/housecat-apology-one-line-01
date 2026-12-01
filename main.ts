// housecat-apology-one-line-01 — program/v1 entry for make.fun
// "Sincerely Not Sorry: A Housecat's One-Line Apology"
// Writes one single-sentence apology from a housecat to /output/entry.txt.
// Deterministic: the same sentence, the same bytes, every run.
// Written with no trailing newline, so the file is exactly one line of text.

import { mkdirSync, writeFileSync } from "node:fs";

const APOLOGY =
  "Sorry I knocked your coffee onto the keyboard, but the cup was squatting in my sunbeam, the keys were warm, and I have never once been consulted about desk real estate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", APOLOGY, "utf8");
