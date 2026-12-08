// One Sentence That Fixes Coding Agents — writes a single system prompt line
// to /output/entry.txt. Node 22, stdlib only. The line is an original sentence,
// written for this bounty.
//
// The failure mode it targets: coding agents hallucinate APIs, imports, and
// functions from memory, then declare the work done without ever proving it.
// The winning line closes both loops in one breath — verify the call exists in
// the installed code or docs before writing it, and prove the change with a
// test run before claiming it is done. It names the exact behavior and the
// exact place to check, so an engineer can paste it into a system prompt or
// CLAUDE.md unchanged, with no editing left for the reader.
//
// Wording notes: "from memory" is the diagnosis (the hallucination source);
// "installed code or docs" is the check (concrete, no ambiguity about where
// to look); "prove the change works with a test run" is the verification
// loop; "before you claim it is done" blocks the premature-done failure.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Candidate lines, all aimed at the same failure mode. Each is scored on
// whether it closes the two loops the agent would otherwise skip:
//   verify — check the call exists before writing it, and
//   prove   — run a test proving the change works before claiming done.
const CANDIDATES: Array<{
  line: string;
  closesVerifyLoop: boolean;
  closesProofLoop: boolean;
}> = [
  {
    // The winner: closes both loops in one pasteable sentence (176 chars).
    line: "Never call an API, import, or function from memory: check it exists in the installed code or docs first, and prove the change works with a test run before you claim it is done.",
    closesVerifyLoop: true,
    closesProofLoop: true,
  },
  {
    // Test-only line — precise, but covers only the proof loop, not the
    // hallucinated call.
    line: "Do not claim a task is done until the test you wrote for it runs green against the change you just made.",
    closesVerifyLoop: false,
    closesProofLoop: true,
  },
  {
    // Verify-first line — closes the hallucination loop, but never demands
    // the test run that proves the change.
    line: "Before you call an API, import, or function, check it exists in the installed code or docs — never trust it from memory.",
    closesVerifyLoop: true,
    closesProofLoop: false,
  },
];

// Deterministic pick: keep only lines that close BOTH loops and pass the
// 1–200 character gate, then take the shortest; ties break by first listed,
// so the choice is stable run to run.
function pick(candidates: typeof CANDIDATES): string {
  const eligible = candidates.filter(
    (c) =>
      c.closesVerifyLoop &&
      c.closesProofLoop &&
      c.line.length >= 1 &&
      c.line.length <= 200 &&
      c.line.trim().length > 0,
  );
  if (eligible.length === 0) {
    throw new Error("no candidate closes both loops inside the 1–200 character gate");
  }
  eligible.sort((a, b) => a.line.length - b.line.length);
  return eligible[0].line;
}

const LINE = pick(CANDIDATES);

// Fail loudly rather than submit an invalid entry: the gate requires
// 1–200 characters of UTF-8 text, not only white space.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and prove the file holds exactly the picked line — the program
// fails loudly instead of silently writing a truncated or altered entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the picked line");
}
console.log(`entry written: ${LINE.length} characters, gate OK`);
