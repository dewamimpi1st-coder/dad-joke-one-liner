// One dad joke, delivered at the dinner table and repeated anyway.
//
// Drafts weighed in this session:
//  1. Thermostat / "to a degree" (chosen: a real pun, the classic
//     thermostat-tyrant dad, and the turn-down lands as the twist)
//  2. Dad threatening to turn the car around until the GPS sighs
//     (fresh and specific, but no pun for the groan)
//  3. Instruction manuals as spoilers for the extra screws
//     (tight and specific, but again observation rather than pun)
// The brief asks for the pun a father repeats while the table groans,
// so the thermostat line wins: setup, pun, then he turns it down anyway.

import { mkdirSync, writeFileSync } from "node:fs";

// Assembled from its beats so the setup, the pun, and the twist stay
// visible as separate parts: plea, agreement-with-pun, betrayal.
const beats: readonly string[] = [
  "I begged Dad to turn up the heat.",
  "He said he understood to a degree —",
  "then turned the thermostat down two.",
];

function assemble(parts: readonly string[]): string {
  let line = "";
  for (let i = 0; i < parts.length; i++) {
    if (i === 0) {
      line = parts[i];
    } else {
      line = `${line} ${parts[i]}`;
    }
  }
  return line;
}

const joke = assemble(beats);

if (joke.trim().length === 0 || joke.length > 140 || joke.includes("\n")) {
  throw new Error(`not a valid one-line dad joke (${joke.length} chars)`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", joke + "\n", "utf8");
} catch {
  console.error("note: /output/entry.txt not writable here, stdout only");
}

console.log(joke);
