// One sentence that makes a stranger smile.
//
// The idea: warmth first, wit second. Instead of telling the reader they
// are wonderful (a cliche they can shrug off), the sentence shows them a
// small, concrete chain of kindness -- strangers holding doors for other
// strangers -- and then reveals, as the twist, that the reader is already
// a member of that chain. The compliment cannot be dodged, because it is
// framed as a fact about a conspiracy they have already joined.
//
// The sentence is assembled from named parts so every clause earns its
// place, then validated against the bounty gate before anything is
// written: exactly one sentence, a single line, 1-280 characters, and
// no links or wallet addresses.

import { mkdirSync, writeFileSync } from "node:fs";

// The chain of kindness. Each link is a stranger doing one tiny,
// unremarkable, genuinely kind thing for the next stranger.
const chainLinks: string[] = [
  "A stranger once held a door for someone",
  "who held a door for someone",
  "who held a door for you",
];

// The reveal: the reader is not being invited into something new,
// they are being informed they already belong to it.
const reveal: string = "so congratulations";

// The twist that turns a polite observation into a smile: the chain
// is rebranded as a conspiracy, which is the last word anyone expects
// next to the word "polite".
const twist: string = "you are already part of a very polite conspiracy";

function assembleSentence(links: string[], revealClause: string, twistClause: string): string {
  const chain = links.join(" ").trim();
  const sentence = `${chain}, ${revealClause}: ${twistClause}.`;
  // Collapse any accidental double spaces from the join so the output
  // is exactly one clean line of prose.
  return sentence.replace(/\s+/g, " ");
}

function countSentenceEnders(text: string): number {
  // Count terminal punctuation that ends a sentence. A colon or comma
  // is fine inside one sentence; a second full stop is not.
  const matches = text.match(/[.!?]+(?=\s|$)/g);
  return matches === null ? 0 : matches.length;
}

function validateSentence(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (countSentenceEnders(text) !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a full stop");
  }
  if (/https?:\/\/|www\./i.test(text)) {
    throw new Error("entry must not contain a link");
  }
  if (/0x[0-9a-fA-F]{20,}/.test(text)) {
    throw new Error("entry must not contain a wallet address");
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/ {2,}/.test(text)) {
    throw new Error("entry must not contain double spaces");
  }
  if (!/^[A-Z]/.test(text)) {
    throw new Error("entry must start with a capital letter");
  }
  // Guard the warmth-first rule mechanically: the sentence must name a
  // concrete kind act and land its twist, not drift into generic praise.
  if (!text.includes("held a door") || !text.includes("polite conspiracy")) {
    throw new Error("entry lost its concrete act or its twist");
  }
}

const entry: string = assembleSentence(chainLinks, reveal, twist);
validateSentence(entry);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

console.log(entry);
console.log(`characters: ${entry.length}`);
