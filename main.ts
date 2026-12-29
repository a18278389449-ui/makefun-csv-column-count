import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function countFields(line: string): number {
  let commas = 0;
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        // Doubled quote inside a quoted section: one literal quote.
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      commas++;
    }
  }
  return commas + 1;
}

function processText(text: string): string {
  // Empty input has no lines at all, so it produces empty output.
  if (text.length === 0) return "";
  const lines = text.split("\n");
  // A trailing newline terminates the last line; it does not start a new
  // (empty) one, so drop the empty segment it leaves behind. A final line
  // without a newline is kept as-is.
  if (text.endsWith("\n")) lines.pop();
  const counts = lines.map((rawLine) => {
    // Strip the CR of a CRLF line ending.
    const line = rawLine.endsWith("\r") ? rawLine.slice(0, -1) : rawLine;
    // An empty line still has one field (commas + 1 with zero commas), and
    // an unclosed quote simply stays open until the end of its line because
    // quote state is reset for every line.
    return String(countFields(line));
  });
  return counts.join("\n") + "\n";
}

const inputDir = "/input";
const outputDir = "/output";

let inputFiles: string[] = [];
if (existsSync(inputDir)) {
  try {
    inputFiles = readdirSync(inputDir).filter((name) => name.endsWith(".in")).sort();
  } catch {
    inputFiles = [];
  }
}

if (inputFiles.length > 0) {
  mkdirSync(outputDir, { recursive: true });
  for (const name of inputFiles) {
    const text = readFileSync(join(inputDir, name), "utf8");
    const outName = name.slice(0, -".in".length) + ".out";
    writeFileSync(join(outputDir, outName), processText(text));
  }
} else {
  const text = readFileSync(0, "utf8");
  process.stdout.write(processText(text));
}
