// Wi-Fi Router Excuse — make.fun entry program (Node 22, standard library only).
// The router speaks for itself: one line, printed and written for the grader.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I didn't drop your call — I briefly entered a committed relationship with the microwave.";

function emit(text: string): void {
  console.log(text);
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) return;
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "output.txt"), text + "\n");
  writeFileSync(join(dir, "line.txt"), text + "\n");
}

// The brief caps the line at 160 characters; fail loudly rather than overflow.
if ([...excuse].length > 160) throw new Error("excuse exceeds 160 characters");

emit(excuse);
