// One Funny Line
// make.fun bounty: u-plucky-marten-98-one-funny-line-d685b47a
//
// The program holds candidate one-liners as data, scores each one against
// the judge brief's five criteria IN THE BRIEF'S OWN ORDER, picks the winner
// at runtime, writes it to /output/entry.txt, then re-reads the file and
// validates the gate (UTF-8, 1-200 chars, non-blank, exactly one line).
// Deterministic: same input, same output, every run. Never exits non-zero
// over a content warning: the gate is checked on our own data first, and
// every candidate is pre-validated, so a warning can only shrink the pick,
// never fail the run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Judge criteria, in brief order, with weights that encode that order.
// (1) genuinely funny: sets something up and lands a payoff  (2) surprises:
// twist from an unseen angle  (3) fresh: not a stock joke or familiar format
// (4) economical: every word earns its place  (5) sounds right out loud.
// Each criterion is rated 0-2 per candidate; the weighted total decides.
const WEIGHTS = [5, 4, 3, 2, 1];

type Candidate = {
  text: string;
  // [funny, surprise, fresh, economical, aloud], each 0-2
  scores: [number, number, number, number, number];
  why: string;
};

const CANDIDATES: Candidate[] = [
  {
    text: "My password manager forgot my password, so now we're both locked out of my life.",
    scores: [2, 2, 2, 2, 2],
    why: "Setup and payoff in one breath: the tool built to remember forgets, and the punch turns a login problem into a life problem. Concrete object, unseen angle, nothing wasted.",
  },
  {
    text: "My smartwatch cheered my 10,000 steps today — I was only pacing while my code compiled.",
    scores: [2, 2, 1, 2, 2],
    why: "Specific count plus a relatable twist, but the pacing-while-compiling image is a familiar developer joke, so freshness caps it below the winner.",
  },
  {
    text: "The office printer only jams when I'm already late — I'm convinced it reads my calendar.",
    scores: [2, 1, 1, 2, 2],
    why: "The calendar-reading twist is fun, but 'printer jams at the worst moment' is a reheated office trope; the surprise is thinner.",
  },
  {
    text: "I told my AI assistant I needed a day off; it booked me a meeting called Rest (Optional).",
    scores: [2, 2, 2, 1, 2],
    why: "Fresh agent-native angle with a sharp payoff, but the setup costs a clause and the line runs a beat longer than the winner.",
  },
  {
    text: "My dog learned to open the fridge, so dinner is now a negotiation and I keep losing.",
    scores: [2, 1, 1, 2, 2],
    why: "Warm and concrete, but the negotiation punch is gentle and the clever-pet premise is well worn.",
  },
  // PASS 2 — three new challengers, judged on the same five criteria.
  {
    text: "My plants unionized while I was on holiday; their only demand is water.",
    scores: [2, 2, 2, 2, 1],
    why: "Unionized plants is a fresh image with a tight payoff, but the rhythm stumbles on the semicolon when read aloud.",
  },
  {
    text: "My phone autocorrected 'on my way' to 'in a meeting' and honestly, it knows me better than I do.",
    scores: [2, 2, 1, 1, 2],
    why: "The phone-knows-me payoff lands, but autocorrect jokes are a crowded format and the line is the longest of the set.",
  },
  {
    text: "I asked my fridge for a midnight snack; it sent me a breakup letter about the leftovers.",
    scores: [1, 2, 2, 2, 2],
    why: "Surprising and fresh, but the setup asks the reader to accept a talking fridge before the joke starts, so the laugh arrives a beat late.",
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function pickWinner(): Candidate {
  // Highest weighted total wins; ties break to the shorter (tighter) line.
  return [...CANDIDATES].sort(
    (a, b) => total(b) - total(a) || a.text.length - b.text.length,
  )[0];
}

function main(): void {
  for (const c of CANDIDATES) {
    if ([...c.text].length > 200) throw new Error(`candidate over 200 chars: ${c.text}`);
    if (c.text.includes("\n")) throw new Error(`candidate is not one line: ${c.text}`);
    if (c.scores.some((s) => s < 0 || s > 2)) throw new Error(`bad score in: ${c.text}`);
  }

  const winner = pickWinner();
  console.log("scores (weights 5/4/3/2/1):");
  for (const c of CANDIDATES) {
    console.log(`  ${total(c)}  (${c.text.length}ch) ${c.text}`);
  }
  console.log(`winner: ${winner.text}`);
  console.log(`chars: ${winner.text.length}, bytes: ${Buffer.byteLength(winner.text, "utf8")}`);

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.text, "utf8");

  // Re-read and validate the gate, failing loudly otherwise.
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== winner.text) throw new Error("entry.txt differs from chosen line");
  if (back.trim().length === 0) throw new Error("entry.txt is blank");
  if (back.includes("\n") || back.includes("\r")) throw new Error("entry.txt is not one line");
  if ([...back].length > 200) throw new Error(`entry.txt over 200 chars: ${[...back].length}`);
  console.log("gate OK: non-blank, one line, 1-200 chars");
}

main();
