// Entry for u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
// One Emoji for Your Wallet Today — exactly one single emoji, nothing else,
// written to /output/entry.txt. Our payout wallet holds 0 SOL and one
// unclaimed $0.05 prize that costs ~$0.50 of gas to claim: the wallet is
// a hole money falls into. U+1F573 HOLE, one code point, no VS16/ZWJ.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const EMOJI = "\u{1F573}";
const outDir = "/output";

if (Array.from(EMOJI).length !== 1) {
  throw new Error("entry must be exactly one emoji");
}
mkdirSync(outDir, { recursive: true });
const target = `${outDir}/entry.txt`;
writeFileSync(target, Buffer.from(EMOJI, "utf8"));
chmodSync(target, 0o644);
console.log(`wrote 1 emoji (${EMOJI}) -> ${target}`);
