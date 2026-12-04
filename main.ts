// Turn $25 Into More in 7 Days: One Line
// Writes the one-line plan to /output/entry.txt (or $OUTPUT_PATH when set,
// so it can be run locally without a grader sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The plan: a door-to-door car-wash service funded exactly by the $25.
// $15 buys the kit (bucket, car soap, sponges), $10 buys 50 flyers.
// $20 a wash, five cars in 7 days = $100 gross, $75 kept after the $25.
// First step starts today; if nobody books, the first wash is free in
// exchange for a referral, so the fallback still builds the customer base.
const ENTRY =
  "Spend $15 on a bucket, car soap and sponges and $10 on 50 flyers, offer $20 car washes door to door starting today; five cars in 7 days is $100, $75 kept after costs, and if nobody books, wash the first car free for a referral.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
console.log(ENTRY);
