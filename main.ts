import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "Our deploy failed because someone pushed directly to main. It was me. I am someone.";

// The gate wants 1 to 140 characters of UTF-8 text, not only whitespace.
if (joke.length < 1 || joke.length > 140 || joke.trim().length === 0) {
  throw new Error(`joke is ${joke.length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
