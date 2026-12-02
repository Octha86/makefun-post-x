// Nova Drift video entry for make.fun.
// The graded program has one job: hand POST.json to the output directory
// exactly as committed, so the house can read the X post named inside it.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, 'POST.json'), join(outputDir, 'POST.json'));
