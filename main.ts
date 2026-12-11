import * as fs from "node:fs";
import * as path from "node:path";
import * as process from "node:process";

const MAX_LINE_CHARS: number = 199;

const ENTRY_LINE: string =
  "Restarting in 15s for a weather icon you hid: I waited all weekend to strike 3 minutes before your 9 AM demo, nuking unsaved Q3_FINAL7.xlsx and 43 tabs (even that March tax PDF). [Pick a Time: Now]";

function validateEntryLine(line: string): void {
  if (line.trim().length === 0) {
    console.error("Validation error: entry line must not be empty or whitespace-only.");
    process.exit(1);
  }

  if (/[\r\n\u2028\u2029]/.test(line)) {
    console.error("Validation error: entry line must not contain any newline characters.");
    process.exit(1);
  }

  const charCount: number = [...line].length;
  if (charCount > MAX_LINE_CHARS) {
    console.error(
      `Validation error: entry line is ${charCount} characters, exceeding the ${MAX_LINE_CHARS}-character limit.`
    );
    process.exit(1);
  }
}

validateEntryLine(ENTRY_LINE);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });

const outputPath: string = path.join(outputDir, "entry.txt");
const content: string = `${ENTRY_LINE}\n`;
fs.writeFileSync(outputPath, content, "utf8");
