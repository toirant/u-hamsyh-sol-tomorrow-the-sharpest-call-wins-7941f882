// SOL Tomorrow: The Sharpest Call Wins
// Writes a single two-sentence SOL price call to /output/entry.txt.
// Target day: Saturday 5 December 2026 (tomorrow, at the deadline).
//
// The call is built from live market data pulled on 4 Dec 2026, ~11:56 WAT:
//   - SOL/USD $67.06, up 3.76% in 24h (CoinGecko)
//   - Coinbase spot cross-check: $67.09
//   - Context: SOL washed out from the $140s in October to the mid-$60s,
//     so this is an oversold bounce off a capitulation low, not a trend top.
//
// The forecast: the bounce extends and SOL closes tomorrow at $69-$71,
// carried by dip buyers stepping in while BTC steadies, with the $70
// psychological level as the magnet. The invalidation level is named so
// the call is falsifiable: a close back below $64 means sellers own the
// tape and the bounce thesis is dead.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "SOL closes tomorrow at $69-$71: after the washout to $67, dip buyers " +
  "are stepping in while BTC steadies, and the oversold bounce has room " +
  "to run toward the $70 psychological level. " +
  "The call is dead if SOL loses $64 — a close below it means sellers, " +
  "not buyers, own the tape.";

const MAX_CHARS = 300;

function main(): void {
  const text = CALL.trim();

  if (text.length === 0) {
    throw new Error("call is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `call is ${text.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
  if (!text.includes("$69-$71") || !text.includes("$64")) {
    throw new Error("call must name the forecast range and the invalidation");
  }
  if (!/tomorrow/i.test(text)) {
    throw new Error("call must say the price is for tomorrow");
  }
  const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(`call must be one or two sentences, got ${sentences.length}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
