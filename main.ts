// Revision note: the deliverable is a single emitted text file.
// Output gate: that file must be UTF-8, non-blank, 1 to 130 characters, and roughly 20 words.
// Determinism: the output is a fixed literal; the program reads no arguments, files, environment, clock, network, or randomness.
// Voice and grievance: feline perspective, tied to a concrete home-office detail already present below involving the keyboard.
// One-Star Review, Written by the Cat: a house cat rates the owner's setup.
// Gate: /output/entry.txt must be UTF-8 text, 1 to 130 characters, non-blank.
// Determinism: one fixed string literal; no input, clock, network, or randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "One star. He stole my sunny chair for video calls, typed over my tail, and called it work. I sat on the keyboard.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
