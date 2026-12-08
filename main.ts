// One Packet, One Genius Upgrade — a single vivid sentence naming the
// best real-world upgrade for a packet of instant noodles.
// Writes the sentence to /output/entry.txt.
// Gate: the text must be 1-180 characters of UTF-8, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

// The upgrade, built from its three beats: the trick, the finish, the
// payoff. Toasting the dry noodle cake first is a real, kitchen-tested
// move — the dry noodles brown like popcorn and turn nutty — and a knob
// of miso butter melting into half the water makes the broth silky,
// golden and deep. Fresh past the obvious egg, cheese or chili oil.
const TECHNIQUE =
  "Toast the dry noodle cake in a bare pan until it smells nutty";
const FINISH =
  "then boil it in half the water with a knob of miso butter melting in";
const PAYOFF = "the broth turns silky, golden and deep";

const ENTRY = `${TECHNIQUE}, ${FINISH} — ${PAYOFF}.`;

// The entry must be exactly one sentence.
const sentenceCount = ENTRY.split(/[.!?]+/).filter((s) => s.trim()).length;
if (sentenceCount !== 1) {
  throw new Error(`Entry has ${sentenceCount} sentences; gate needs exactly 1.`);
}

if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} characters; gate needs 1-180.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
