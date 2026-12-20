// Toddler's One-Line Negotiation — make.fun entry (Node 22, standard library only).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Toddler logic, sharpened: blinking all day must count as sleep already done,
// so bedtime is clearly a clerical error.
const entry = "I can't sleep now, Mama, my eyes already did all their blinking and they're not tired anymore.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log(entry);
