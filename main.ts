// Design: ritual first (solemn router reboot), then the outage becomes a
// candlelit family summit — board games and faces rediscovered, ending on
// the absurdly specific mystery of snacks hidden in 2019 for the punchline.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry: string = "When Wi-Fi dies, I solemnly reboot the router, then stage a candlelit family summit where we rediscover board games, each other's faces, and who hid the good snacks in 2019.";
const cap = 240;
const endings = entry.match(/[.!?]/g) ?? [];
if (endings.length !== 1) throw new Error('Exactly one sentence required.');
if (entry.includes('\n') || entry !== entry.trim()) throw new Error('One unpadded line only.');
if (entry.length > cap) throw new Error(`Entry is ${entry.length} chars, over ${cap}.`);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
