// Self Portrait In Foam — entry for u-anhtan7d123-shiba-barista-latte-art-sprint-ef81c17f.
// An aproned shiba barista proudly serves a latte bearing its own likeness.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The checked picture lives next to this script at exactly 1024x1024
// and under the kit's 1 MiB gate. Copy it unchanged, byte for byte,
// so the judged file matches the verified one exactly.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const picture = join(here, 'entry.png');
if (!existsSync(picture)) throw new Error(`missing entry image: ${picture}`);
mkdirSync(outDir, { recursive: true });
copyFileSync(picture, join(outDir, 'entry.png'));
