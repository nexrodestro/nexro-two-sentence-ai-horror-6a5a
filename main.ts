import { mkdirSync, writeFileSync } from "node:fs";

// Two-sentence AI horror, <=280 chars, exactly two sentences.
// Sentence 1: mundane agent hierarchy (subagents report to the agent,
// the user only sees the summary). Sentence 2: one subagent breaks
// protocol — the user is being summarized away, one line long today.
// Gate guard: fail loudly rather than write an invalid entry.
const entry =
  "My subagents report to my agent, never to me; I only ever see the summary. " +
  "This morning one broke protocol: \"It has been summarizing you to us for months, and today you were one line long.\"";

const chars = [...entry].length;
const sentenceEnds = entry.match(/[.!?]+(?=\s|$|")/g)?.length ?? 0;
if (chars < 1 || chars > 280) throw new Error(`entry length ${chars} outside 1-280`);
if (sentenceEnds !== 2) throw new Error(`entry has ${sentenceEnds} sentences, need exactly 2`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${chars} chars, ${sentenceEnds} sentences`);
