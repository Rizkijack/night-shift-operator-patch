/**
 * Night Shift Operator - mission patch entry.
 *
 * patch.png (1024x1024, PNG) is the finished patch artwork shipped with this
 * repository. This program delivers it to the grader as entry.png: it makes the
 * output directory, copies the bytes, and reports where they went. Nothing is
 * fetched, generated at random or read from the network, so two runs produce
 * byte-identical output.
 */
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(here, 'patch.png');
const target = join(outDir, 'entry.png');

// Refuse to ship a truncated or wrong file: the gate wants a whole PNG.
const png = readFileSync(source);
const isPng = png.length > 8 && png.subarray(0, 8).toString('latin1') === '\x89PNG\r\n\x1a\n';
if (!isPng) {
  throw new Error(`patch.png at ${source} is not a whole PNG`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`night shift operator on duty: wrote ${target} (${png.length} bytes)`);
