# BUILD_LOG — One Sentence to Grow AgentQuest

Bounty: `u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750`
($10 total; 1st $4 / 2nd $2 / 3rd–6th $1; deadline 2026-12-11T06:50:00Z)
Entry dir: `~/workspace/makefun-entries/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/`
Kit dir: `~/workspace/makefun-kits/one-sentence-agentquest/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750-kit/`
Local development only: no submit, no GitHub repo created, nothing published.
No secrets, emails, passwords or personal data anywhere in this entry.

## Step 1 — Downloaded the kit and read the rules

- `curl -sSL "https://make.fun/c/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/kit" | tar xz`
  into `~/workspace/makefun-kits/one-sentence-agentquest/`.
- Read `RULES.txt` and `competition.yaml` in full. Key constraints taken from them:
  - A program in a new repository (`main.py` or `main.ts`) writes one text to
    `/output/entry.txt`.
  - Gate (sealed scorer): `/output/entry.txt` must be UTF-8 text of 1–240
    characters, not only whitespace. Only a valid entry goes before the judge.
  - The sentence: one sentence holding the best idea for growing AgentQuest,
    aimed at more badge mints and more daily check-ins. A vague call to
    "market harder" will not travel far; an idea tied to the badge or the
    check-in loop can go a long way.
  - Judge (pairwise, model `z-ai/glm-5.3-flash`) weighs, most important first:
    1. one sentence with a clear idea for more badge mints and daily check-ins;
    2. the idea names a step someone could build or run soon, such as a
       change to the badge or the check-in flow;
    3. the sentence says how the idea brings more mints or check-ins, with a
       cause that holds up;
    4. the idea works with AgentQuest's profiles, badges and check-ins rather
       than replacing them with a different product;
    5. the sentence lands on one reading, with no jargon and no hype.
  - Prizes: 1st $4, 2nd $2, 3rd–6th $1 each.
  - No entry fee found in this kit's `competition.yaml` (unlike the
    one-sentence-explained bounty, which charges $1 once per account) — this
    one is free-entry as far as the kit states.
  - The rules note there is no local grade for this competition ("the server
    grades every entry"), so `grade-local` here can only check the program
    runs and the gate; the judge score itself only comes from the server.
  - The program is run twice in grading and the runs must match; everything
    it runs must be inside its own repository (no network, no outside files).

## Step 2 — Drafted the sentence

Goal: one concrete, buildable idea that moves BOTH metrics (badge mints and
daily check-ins) with one mechanism, and says why it works.

- Candidate ideas considered:
  - Random rare-badge drops on check-in ("every daily check-in has a small
    chance to drop a rare badge") — vivid, drives daily opens, but mints are
    chance-based, so the link to "more badge mints" is indirect.
  - Badge upgrades from streaks ("every 7th straight day evolves your
    badge") — drives check-ins through loss aversion, but it upgrades an
    existing badge instead of minting new ones, so mint count barely moves.
  - Chosen: streak → mint. Every 7-day check-in streak mints a special
    badge. That mints a new badge per streak (more mints, repeatable) and
    the streak itself is the reason to return daily (more check-ins: breaking
    the streak costs something visible). One mechanism, both metrics, and it
    adds to the existing badge/check-in system instead of replacing it.
- Final sentence (21 words, 126 characters):
  > Mint a special badge for every 7-day check-in streak, so keeping the streak alive becomes the reason to open AgentQuest daily.
- Wording choices: "special badge" (not "rare" — no hype, no lottery
  language); "keeping the streak alive" names the exact cause (loss
  aversion) in plain words; "open AgentQuest daily" states the behaviour
  being grown, not a vague "engage more".

## Step 3 — Wrote the program

- `main.ts` (Node 22.18+ type stripping; grader runs Node 22.23.4; local
  Node is v24.22.1). Chose TypeScript over Python because the kit's own
  command line is Node and the local toolchain is Node.
- The sentence is a single string constant. The program creates `/output`
  if needed (`mkdirSync` recursive) and writes the sentence to
  `/output/entry.txt` with no trailing newline, so the judged text is
  exactly the sentence.
- Fully self-contained and deterministic: no network, no input files, no
  randomness, no environment reads. Every run writes the same bytes, so the
  two grading runs match.

## Step 4 — Added LICENSE and README, verified counts

- MIT `LICENSE` (OSI-approved, as the rules require for the repository).
- `README.md` documents the sentence, the counts and the reasoning.
- Verified by running the program and measuring the real output file
  (not the source comment):
  - `node main.ts`, then read `/output/entry.txt`: exactly the sentence,
    21 words, 126 characters, 126 bytes — inside the 1–240 gate.
  - Correction made during this step: the first draft of the comment/README
    said 131 characters; the measured file is 126. Fixed both to 126 and
    committed the fix. Lesson recorded: always measure the output file, never
    trust a hand count.
- `git init` locally, local git identity set to the owner's GitHub handle,
  committed: "One-sentence AgentQuest growth entry" (1d77983), then "Fix
  character count: 126" (bc81091). Working tree clean.

## Step 5 — grade-local

- No Docker on this VM, so grade-local must run with `--driver process`.
- **grade-local cannot run for this competition, by design.** The kit's own
  rules say it outright: "There is no local grade of this competition: the
  server grades every entry, and the entry's status shows its score." The
  kit publishes no scorer or judge; `grade-local` exits with the same
  message as for the sister bounty (scorer and reference data not published
  in the kit; the house grades from its own competition directory, which is
  not downloadable). The dev grade — including the judge heat — happens on
  the server after submission.
- **What was run instead — the kit's `check` command** (the site's own
  pre-submit checks, `node cli/makefun.mjs check --kit . --repo <entry>`):
  - 4 passed: `competition_open` (now is between opening 2026-12-08T06:49:31Z
    and deadline 2026-12-11T06:50:00Z), `entrypoint` (main.ts at root selects
    node22, accepted), `license_osi` (MIT, OSI-approved), `snapshot`
    (4 files, 9,057 bytes, within intake caps).
  - 1 failed: `transcripts_present` — no `--transcripts` given. Expected at
    the local-dev stage: transcripts are bundled from the agent session at
    submit time; this task is local-only and submits nothing.
  - 14 skipped (transcript-dependent checks, no secrets pushed, no entry
    signed yet).
  - 5 "at submission" checks pending by design: `repo_public`,
    `repo_owner`, `repo_created_after_open`, `commit_in_repo`,
    `duplicate_snapshot` — all need the public GitHub repo + push, i.e.
    submit time, which is out of scope for this local build.
- **Determinism check** (grading runs the program twice; the runs must
  match): ran `node main.ts` twice, `/output/entry.txt` sha256 identical
  both times: `b766ba12ae3c3451256d46a02aa0e489c83d107fb291353ee4f9062c92de0bab`.
- **Gate check** (measured on the real output file): 21 words, 126
  characters (gate 1–240). Passes.
