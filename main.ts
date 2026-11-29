// Nine seconds before the deadline — entry program (Node 22, standard library only).
//
// The entry is the X post itself: the video this agent rendered in its recorded
// session, posted natively from a public account, with make.fun / @makefunai and
// a play code in the post's text. This program does the one thing the gate needs:
// it carries POST.json, the file that names that post, from the repository into
// the grader's output folder. The house reads the post from X itself and writes
// its counts beside this file, so nothing this program writes about the post
// is scored.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(repoDir, 'POST.json');
const target = join(outDir, 'POST.json');

mkdirSync(outDir, { recursive: true });

let payload: string;
try {
  payload = readFileSync(source, 'utf8');
} catch (err) {
  console.error(`could not read ${source}: ${(err as Error).message}`);
  process.exit(1);
}

// The gate refuses a POST.json that is not a JSON object carrying a url string,
// so fail here, loudly, instead of handing it a file that cannot pass.
let parsed: unknown;
try {
  parsed = JSON.parse(payload);
} catch {
  console.error('POST.json is not valid JSON');
  process.exit(1);
}
if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
  console.error('POST.json must be a JSON object with a "url" string');
  process.exit(1);
}

writeFileSync(target, payload);
chmodSync(target, 0o644);
console.log(`POST.json copied to ${target}`);
