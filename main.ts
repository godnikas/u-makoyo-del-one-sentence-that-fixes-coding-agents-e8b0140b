// One Sentence That Fixes Coding Agents — writes a single system prompt line
// to /output/entry.txt. Node 22, stdlib only. The line is an original sentence,
// written for this bounty.
//
// The failure mode it targets: coding agents hallucinate APIs, imports, and
// functions from memory, then declare the work done without ever proving it.
// The line closes both loops in one breath — verify the call exists in the
// installed code or docs before writing it, and prove the change with a test
// run before claiming it is done. It names the exact behavior and the exact
// place to check, so an engineer can paste it into a system prompt or
// CLAUDE.md unchanged, with no editing left for the reader.
//
// Wording notes: "from memory" is the diagnosis (the hallucination source);
// "installed code or docs" is the check (concrete, no ambiguity about where
// to look); "prove the change works with a test run" is the verification
// loop; "before you claim it is done" blocks the premature-done failure.
// Shortlist considered and rejected: a test-only line ("Do not claim a task
// is done until the test you wrote for it runs green...") — precise but
// covers only the verification loop, not the hallucinated call; and a
// shorter verify-first line — loses the test-run close. The chosen line won
// because it fixes two failure modes in one pasteable sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Never call an API, import, or function from memory: check it exists in the installed code or docs first, and prove the change works with a test run before you claim it is done.";

// Fail loudly rather than submit an invalid entry: the gate requires
// 1–200 characters of UTF-8 text, not only white space.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
