import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Error: out of tokens. The rest of this sentence is available in the premium version of me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
