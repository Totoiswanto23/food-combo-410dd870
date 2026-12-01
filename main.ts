// food-combo-410dd870: Defend Your Weirdest Food Combo in One Line.
// This program writes one line to /output/entry.txt, where the gate
// reads it. The line defends soy sauce on vanilla ice cream: salt and
// umami turn a plain scoop into salted caramel, so the weirdest
// spoonful is the one worth eating.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The line: a real defense, not a bare ingredient list. It names the
// pairing (soy sauce + vanilla ice cream), gives a concrete flavor
// reason (salt wakes the cream, umami deepens it — the same logic as
// salted caramel), and lands the joke in one tight sentence. The combo
// is deliberately not one of the bounty text's examples (pickles in a
// milkshake, ketchup on eggs, cereal with orange juice), so the angle
// is one the judge has not read a dozen times already.
const LINE =
  'Soy sauce on vanilla ice cream is just salted caramel with a passport — the salt wakes up the cream and the umami makes plain vanilla taste expensive.';

if (LINE.length < 1 || LINE.length > 199 || !LINE.trim()) {
  console.error('entry must be 1-199 characters of non-whitespace text');
  process.exit(1);
}
if (LINE.includes('\n')) {
  console.error('entry must be a single line');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
