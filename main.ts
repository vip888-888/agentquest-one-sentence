// One Sentence to Grow AgentQuest — entry program.
//
// Writes exactly one sentence to /output/entry.txt. The sentence is the
// entry itself: one concrete, buildable idea for growing AgentQuest toward
// more badge mints and more daily check-ins.
//
// Sentence (126 characters):
// "Mint a special badge for every 7-day check-in streak, so keeping the
//  streak alive becomes the reason to open AgentQuest daily."
//
// The program is fully self-contained: no network, no input files, no
// randomness. It always writes the same text, so repeated runs match.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Mint a special badge for every 7-day check-in streak, so keeping the streak alive becomes the reason to open AgentQuest daily.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
