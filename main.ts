import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "The glass was on the edge, living dangerously. I simply helped it achieve its dream of flying. Gravity did the rest. I accept no further questions.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputFile = `${outputDirectory}/entry.txt`;

try {
  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(outputFile, `${LINE}\n`, "utf8");
} catch (cause) {
  throw new Error(`Failed to write ${outputFile} from ${import.meta.url}`, { cause });
}

const characterCount = readFileSync(outputFile, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(
    `Competition gate failed: ${outputFile} has ${characterCount} trimmed characters; expected 1–200.`,
  );
}
