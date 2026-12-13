// The unsendable line: polite on the surface, receipts underneath.
// Two specific moments do the work -- the 2am ping and the renamed idea.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const unsent: string =
  "At 2am you pinged 'quick question' on final_v7_REAL, so here is mine: my idea came back with your name on it, and I noticed before the coffee did.";

const MAX_CHARS = 199;

function insist(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

// Length first: a boss line that rambles loses its nerve.
insist(unsent.length >= 40, "too short to land");
insist(unsent.length <= MAX_CHARS, `over ${MAX_CHARS} chars: ${unsent.length}`);

// One line, clean edges, single spaces, full stop at the end.
insist(!/[\r\n]/.test(unsent), "must stay on one line");
insist(unsent.trim() === unsent, "no padded edges");
insist(!unsent.includes("  "), "no double spaces");
insist(unsent.endsWith("."), "end it like you mean it");

// Plain ASCII only, so it pastes cleanly into any chat box.
insist(/^[\x20-\x7e]+$/.test(unsent), "plain ASCII only");

// Specific beats generic: the exact file and the exact hour must appear.
insist(unsent.includes("2am"), "name the hour of the ping");
insist(unsent.includes("final_v7_REAL"), "name the cursed filename");
insist(unsent.includes("your name on it"), "name the stolen credit");
// It reads as one message you could actually send: a single colon
// pivot from their ping to your reply, no rant punctuation.
insist(unsent.split(":").length === 2, "one pivot, not a rant");
insist(!unsent.includes("!"), "deadpan lands harder than shouting");

const outputDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.txt");
const payload = unsent + "\n";
writeFileSync(target, payload, "utf8");

const roundTrip = readFileSync(target, "utf8");
insist(roundTrip === payload, "entry.txt differs from the line");

process.stdout.write(payload);
