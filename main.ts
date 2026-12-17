// Two Hours Late, One Perfect Excuse — candidate process
//
// Gate: /output/entry.txt must be UTF-8, 1-180 chars, not only whitespace.
// Brief: one text to the boss after waking up 2 hours late, 25 words max.
// Judge weighs, in order: (1) reads as that text, (2) funniest,
// (3) relatable oversleep panic, (4) original, not a stock alarm line,
// (5) believable as a flustered message. Ship target 75-110 chars,
// concrete anchor, deadpan twist in the last clause, no jargon.
//
// Candidates (24, five families):
//
// Family A — alarm / phone betrayal:
//  A1. Sorry, boss. I set my alarm for 7pm instead of 7am. It will go
//      off tonight, confidently, twelve hours too late.
//  A2. Sorry, boss. Five alarms went off. I treated them like a
//      snooze-button hostage negotiation and lost.
//  A3. Boss, my phone updated overnight and moved my alarm to a
//      timezone where I am apparently very relaxed.
//  A4. Sorry, boss. I set three alarms, then put my phone in the
//      kitchen so Future Me could deal with it. He did not.
//  A5. Morning, boss. My alarm labelled "seriously, get up" was not
//      taken seriously by anyone involved.
//
// Family B — dream logic:
//  B1. Sorry, boss, I'm two hours late. I heard my alarm in a dream,
//      turned it off there, and felt very responsible.
//  B2. Sorry boss, I dreamed I was already at work and answered
//      emails for two hours. None of it counted, apparently.
//  B3. Boss, I dreamed the meeting went great and everyone clapped.
//      Then I woke up and had to attend it for real, late.
//  B4. Sorry, boss. In my dream I got up, showered, and commuted.
//      Real me contributed none of that effort.
//  B5. Boss, I woke at 7, blinked professionally, and it was 9. My
//      eyelids have submitted their resignation.
//
// Family C — pet / household sabotage:
//  C1. Sorry, boss. My cat sat on my alarm, my chest, then my car
//      keys. She has accepted your apology.
//  C2. Boss, the dog hid one shoe, the cat hid the other. I am
//      negotiating with both unions now.
//  C3. Sorry, boss. I overslept, then my neighbour's rooster started
//      at 9, which feels like a breach of contract.
//  C4. Boss, I woke up under a cat who weighs nine kilos and has no
//      respect for quarterly targets.
//  C5. Sorry, boss. My toddler unplugged my alarm to charge a toy
//      dinosaur. The dinosaur is fully ready for work.
//
// Family D — panic dressing / leaving:
//  D1. Sorry, boss. I woke up two hours late, dressed in nine
//      minutes, then locked myself out wearing one shoe.
//  D2. Boss, I rushed out so fast I brought the TV remote instead of
//      my phone. I am texting from the bus stop, humbled.
//  D3. Sorry, boss. I showered, dressed, grabbed coffee, then
//      realised it was my neighbour's porch I was standing on.
//  D4. Boss, I am on my way. Shirt inside out, toothpaste on my
//      chin, dignity still at home asleep.
//  D5. Sorry, boss. I got ready in eight minutes, then spent twenty
//      looking for keys that were in my hand.
//
// Family E — honest confession / meta:
//  E1. Boss, no excuse. I slept like a phone at 1 percent: suddenly,
//      completely, and with no warning anyone respected.
//  E2. Sorry, boss. My body filed for two extra hours and approved
//      its own request without telling me.
//  E3. Boss, I was not late in my head. In my head I gave a great
//      presentation. Reality has filed a correction.
//  E4. Sorry, boss. I overslept so hard my smartwatch asked if I
//      was okay, which is more concern than I expected today.
//
// Scoring the shortlist on five axes (1-5 each): on-scenario text /
// joke lands / relatable panic / originality / believable fluster.
//  B1 alarm off in a dream   5/5/5/5/5 = 25
//  A1 7pm instead of 7am     5/5/5/4/5 = 24
//  B2 dreamed the emails     5/5/4/5/4 = 23
//  C1 cat on the keys        5/5/4/4/3 = 21
//  D1 locked out, one shoe   5/4/5/4/4 = 22
//  A4 Future Me              5/4/5/3/5 = 22
//  E2 body approved request  4/4/4/4/3 = 19
//  D5 keys in my hand        4/4/5/3/5 = 21
//
// Pairwise among the top five:
//  B1 vs A1: A1 has the cleaner concrete anchor, but a wrong-AM/PM
//    alarm is a known stock mishap; B1's dream-snooze is fresher and
//    the smug "very responsible" twist is pure flustered logic.
//  B1 vs B2: both dream jokes; B2 is about work, B1 is about the
//    exact moment of oversleeping, so B1 is more relatable.
//  B1 vs D1: D1 is visual, but it stacks a second disaster after the
//    oversleep; B1 stays one clean, believable confession.
//  B1 vs C1: C1 is cute, yet it blames the cat; B1 owns the fault,
//    which reads more like a real text to a boss.
//  A1 vs B2 (runner-up): A1's tonight-it-rings tag is tighter.
//
// Compression of the winner, three ways:
//  1. "Sorry, boss, I am running two hours late this morning because
//     I heard my alarm clock in a dream, reached over, turned it off
//     inside the dream, and felt very responsible about the whole
//     thing." (over the 110-char ship target; the apology drowns the
//     twist before it arrives.)
//  2. "I heard my alarm in a dream, turned it off there, and felt
//     very responsible." (79 chars — tight, but nobody is addressed
//     and the two-hours-late scenario never appears, so it fails the
//     judge's first criterion.)
//  3. "Sorry, boss, I'm two hours late. I heard my alarm in a dream,
//     turned it off there, and felt very responsible." (109 chars,
//     21 words — boss addressed, lateness stated up front, concrete
//     anchors are the two hours and the alarm, and the deadpan twist
//     lands in the last clause. Shipped.)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Gate limits, named so the shipped text and any future revision are
// checked against the same numbers the header documents.
const MIN_CHARS = 1;
const MAX_CHARS = 180;
const MAX_WORDS = 25;
// Ship target from the candidate process above: long enough for a
// concrete anchor plus a twist, short enough to land in one read.
const TARGET_MIN_CHARS = 75;
const TARGET_MAX_CHARS = 110;

const line =
  "Sorry, boss, I'm two hours late. I heard my alarm in a dream, turned it off there, and felt very responsible.";

/**
 * Validate a candidate against the gate before writing: 1-180 chars,
 * not only whitespace, single line, and at most 25 words per the
 * brief. Also warn (without failing) when a line passes the gate but
 * drifts outside the 75-110 ship target, so a future edit that
 * weakens the one-read landing is visible.
 */
function validateLine(candidate: string): void {
  if (candidate.length < MIN_CHARS || candidate.length > MAX_CHARS) {
    throw new Error(
      `line length ${candidate.length} outside ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (candidate.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("line must be a single line");
  }
  // Edge whitespace would waste gate characters and read as a typo in
  // a text message; the shipped line starts on "Sorry" and ends on
  // the punch, with nothing to trim.
  if (candidate !== candidate.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  const words = candidate.split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) {
    throw new Error(`line has ${words} words, over the ${MAX_WORDS}-word brief`);
  }
  if (
    candidate.length < TARGET_MIN_CHARS ||
    candidate.length > TARGET_MAX_CHARS
  ) {
    console.warn(
      `warning: ${candidate.length} chars is inside the gate but ` +
        `outside the ${TARGET_MIN_CHARS}-${TARGET_MAX_CHARS} ship target`,
    );
  }
}

/**
 * Write the validated line as UTF-8 with a single trailing newline.
 * Deterministic by construction: no randomness, clock, or network,
 * so repeated runs produce byte-identical entry.txt.
 */
function writeEntry(candidate: string): string {
  validateLine(candidate);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, candidate + "\n", "utf8");
  return outputPath;
}

const outputPath = writeEntry(line);
console.log(`wrote ${line.length} chars to ${outputPath}`);
