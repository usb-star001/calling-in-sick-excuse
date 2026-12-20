import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line: string =
  "Boss, you asked for proof, so I sent a 7:03 photo of me in bed with tissues; you showed it at standup, and now the team votes on whether I look 'sick enough.'";

function main(): void {
  const text: string = line.trim();
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const targets: string[] = ["/output/entry.txt", "./entry.txt"];
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text + "\n", "utf8");
      console.log(text);
      return;
    } catch {
      // fall through to the next target
    }
  }
  throw new Error("could not write entry.txt");
}

main();
