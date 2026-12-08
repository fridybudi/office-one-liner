// office-one-liner: a single office joke, written to entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line =
  'Our standup is so efficient now: we spend fifteen minutes confirming the meeting about the meeting is still on.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${line}\n`, 'utf8');
console.log(`office-one-liner: entry.txt ready, ${line.length} of 280 characters used`);
