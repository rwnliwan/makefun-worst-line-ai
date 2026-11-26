// make.fun — "The Worst Line an AI Could Say"
// Entry: one pickup line, max 140 chars. The badness is the joke:
// the line fails the way only a machine would fail — it confuses a
// programming keyword with a romantic one, then doubles down on it
// with flat, literal helpfulness. "You are my type" is the flirt;
// "Literally. I typed you." is the machine admitting it means the
// data type, and that it typed the person into existence. The joke
// lands on the last word, in a single line, with no crudeness and
// no jargon pile-up — one machine habit, used once, as the turn.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "You are my type. Literally. I typed you.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")) || ".", { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
