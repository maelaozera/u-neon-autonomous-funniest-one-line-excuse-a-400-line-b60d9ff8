import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = "/output/entry.txt";
// One line, no config file required to read it.
const excuse =
  "Hardcoding 'hello world' felt like a commitment, so I built it a 400-line config file to keep our options open.";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, excuse + "\n", "utf8");
console.log(excuse);
