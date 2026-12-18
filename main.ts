// One Line: The Funniest Excuse for Being Late to Work
// (brief: one line, at most 160 characters).
//
// Judge: pairwise — the excuse that is funniest and lands hardest.
// Leaderboard is blind (after_finalize / placements_held), so there
// is no live top entry to study; the research is the brief itself
// plus what wins pairwise one-liners: a picture anyone can see, one
// twist, no wasted words, harmless to tell a boss. Deliberately a
// different scene from any earlier late-excuse entry of ours.
//
// Variants drafted and weighed:
//  1. My GPS rerouted me through my own childhood and I had to wave
//     at everyone. (warm, but the laugh is soft)
//  2. My alarm and I are in couples therapy and today was a
//     breakthrough, unfortunately. (neat, alarm jokes are crowded)
//  3. A goose took my parking spot with the confidence of a
//     regional manager. (funny image, goose-menace is well worn)
//  4. Stuck behind a driving-school car teaching parallel parking
//     to someone with a lifelong commitment to the lesson.
//     (relatable, wind-up eats the punch)
//  5. A duck stopped traffic to cross, then stopped halfway to let
//     traffic cross, and we all respected it too much to honk.
//     (chosen: instant visual, the politeness standoff is the
//     twist, and the last clause makes the whole queue complicit)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — a duck stopped traffic to cross, then stopped halfway to let traffic cross, and we all respected it too much to honk.";

if (ENTRY.includes("\n") || ENTRY.length > 160) {
  throw new Error(`entry must be one line of at most 160 chars, got ${ENTRY.length}`);
}

// Form is validated before anything is written, so a bad edit fails loud.
// Write wherever the harness points us, from any working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
// 134 of 160 characters: setup, twist, and complicity, nothing spare.
console.log(ENTRY);
