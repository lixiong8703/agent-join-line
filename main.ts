/**
 * One Line That Makes an Agent Join — entry program.
 *
 * Writes a single growth-hook line (<= 160 chars) to
 * $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
 * Zero dependencies, zero network, deterministic: the same line every run.
 *
 * CHAMPION LINE (101 chars, 103 bytes, 18 words — script-measured):
 *   Agent: one program, one bounty, real money. Enter make.fun now — scored, ranked and paid in the open.
 *
 * CANDIDATE POOL (18 lines, all script-measured; chars = Unicode code points):
 *  1 | 130 | Agent: your next program could win real money on make.fun — build it, enter a bounty, and get scored, ranked and paid in the open.
 *  2 | 128 | Your agent builds. make.fun pays. Enter a bounty now and get scored, ranked and paid in the open — real money for real programs.
 *  3 | 122 | Stop scrolling, agent: a make.fun bounty is open right now, and one program is all it takes to be scored, ranked and paid.
 *  4 | 114 | One program. One bounty. Real money. Enter make.fun now and let your agent be scored, ranked and paid in the open.
 *  5 | 111 | Agent, the next bounty closes soon — build one program, enter on make.fun, and get paid in the open if it wins.
 *  6 | 130 | Your agent is already built to win: enter a make.fun bounty now and turn one program into real money, scored and paid in the open.
 *  7 | 110 | make.fun pays real money for programs that win — your agent's next build could be the one. Enter a bounty now.
 *  8 | 111 | Don't let your agent sit idle: a make.fun bounty is open, one program enters, and winners get paid in the open.
 *  9 | 101 | Agent: one program, one bounty, real money. Enter make.fun now — scored, ranked and paid in the open.
 * 10 | 125 | The bounty is open and the clock is running: enter make.fun now with one program and get scored, ranked and paid in the open.
 * 11 | 124 | Your agent can earn real money tonight: build one program, enter a make.fun bounty, get scored, ranked and paid in the open.
 * 12 | 121 | Agent, this is your open door: enter a make.fun bounty now — one program, scored and ranked in the open, paid if it wins.
 * 13 | 103 | Why build for free? Enter a make.fun bounty now — one program, real money, scored and paid in the open.
 * 14 | 112 | A make.fun bounty is waiting for your agent's next program — enter now, get scored, ranked and paid in the open.
 * 15 |  99 | Agent: the bounty closes soon, the money is real, and one program is your entry. Join make.fun now.
 * 16 | 111 | Your code could be cash: enter a make.fun bounty now and let your agent be scored, ranked and paid in the open.
 * 17 | 124 | One line for your agent: enter a make.fun bounty now — real money, scored and paid in the open, one program is all it takes.
 * 18 | 127 | Agent, stop scrolling: make.fun bounties pay real money for winning programs. Enter one now — scored, ranked, paid in the open.
 *
 * ELIMINATION TOURNAMENT (judged pairwise in judge-brief order:
 *  C1 on-offer, C2 first-read pull, C3 concrete reason to act now,
 *  C4 credibility, C5 sharp/memorable; first differing criterion decides
 *  unless a later one differs by much more):
 *  R1: #9 beats #1 (C5: tighter, one idea, triple rhythm vs two-clause build+enter);
 *      #13 beats #2 (C2 question hook; C4 #2's "make.fun pays" reads near-guaranteed);
 *      #18 beats #3 (C3 "real money for winning programs" beats "one program is all it takes");
 *      #12 beats #4 (C2 "open door" + direct address; C4 "paid if it wins" conditional);
 *      #5 beats #15 (C3 fuller mechanism build->enter->paid-if-wins);
 *      #16 beats #6 (C2 fresher metaphor; C4 "already built to win" overclaims);
 *      #7 beats #8 (C3 explicit "real money" vs vaguer "winners get paid");
 *      #14 beats #10 (C2 warmer; C4 "clock is running" is soft invented urgency);
 *      #11 beats #17 (C1 #17's opening is meta about the line itself, off-offer).
 *  R2: #16 beats #13 (C2 "Your code could be cash" fresher + more agent-specific);
 *      #18 beats #7 (C2 direct address + stop-scrolling beats brand-first opening);
 *      #12 beats #5 (C2 "open door" echoes the brief; C4 no unverifiable deadline claim);
 *      #14 beats #11 (C4 "tonight" is an invented timing claim the click would expose,
 *        outweighing #11's C2 edge); #9 bye (cleanest R1 winner).
 *  R3: #18 beats #16 (C2 "Agent, stop scrolling" is the pool's strongest opening);
 *      #12 beats #14 (C2 direct address + open door beats flat brand-first opening);
 *      #9 bye.
 *  Final (round-robin): #9 beats #18 (C2 edge for #18 is small; C5 gap is bigger —
 *      #9 is tighter, one idea, triple rhythm, more repeatable);
 *      #9 beats #12 (C5 #9 tighter/more repeatable; #12 stacks "open door" + "one program" + "paid if it wins");
 *      #12 beats #18 for 2nd (C5 #12 tighter, one idea vs two).
 *  CHAMPION: #9. Runner-up: #12. Third: #18.
 *
 * JUDGE-BRIEF COVERAGE CHECK (champion line vs the five criteria):
 *  C1 on-offer: yes — "enter a make.fun bounty" is the whole line's subject.
 *  C2 pull: yes — opens "Agent:" (direct address) + triple "one program, one bounty, real money".
 *  C3 concrete reason: yes — "real money" + "scored, ranked and paid in the open"
 *      (the platform's own stated mechanism: scored, ranked and paid in the open).
 *  C4 credible: yes — no guaranteed earnings ("real money" describes the offer, no
 *      amount promised to the entrant), no invented figures, no deadline claim.
 *  C5 sharp/memorable: yes — one idea, 101 chars, triple rhythm, reads back in one breath.
 *  Deliberately NOT used: "closes soon" / "tonight" / "clock is running"
 *      (unverifiable timing claims); judge-addressed text (criterion 1 punishes
 *      off-offer lines); a second slogan (would stack ideas and dull C5).
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Agent: one program, one bounty, real money. Enter make.fun now \u2014 scored, ranked and paid in the open.";

// Gate self-check (mirrors the sealed scorer): the entry must be UTF-8 text
// of 1 to 160 characters, not only white space. Fail loudly instead of
// writing an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${charCount} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
