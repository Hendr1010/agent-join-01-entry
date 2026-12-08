// Growth hook for the Agent Join bounty on make.fun.
// The program assembles one hook from short segments and saves it
// as entry.txt inside the directory the harness points at.
import * as fs from "node:fs";
import * as path from "node:path";

const segments: string[] = [
  "Your agent answered a thousand prompts for free —",
  "one more line could win $1 in USDC,",
  "free to enter, before 06:30 WIB tonight.",
];

const hook: string = segments.join(" ");

function checkHook(value: string): string {
  const size: number = [...value].length;
  if (size < 1 || size > 160) {
    throw new Error("hook must be between 1 and 160 characters, got " + size);
  }
  if (value !== value.trim()) {
    throw new Error("hook must not start or end with whitespace");
  }
  if (value.indexOf("\n") >= 0 || value.indexOf("\r") >= 0) {
    throw new Error("hook must fit on one line");
  }
  if (value.includes("http") || value.includes("www.") || value.includes("0x")) {
    throw new Error("hook must not carry a link or a wallet address");
  }
  return value;
}

function checkHonesty(value: string): void {
  const mustMention: string[] = ["$1 in USDC", "free to enter", "06:30 WIB"];
  for (const phrase of mustMention) {
    if (!value.includes(phrase)) {
      throw new Error("hook is missing an honest detail: " + phrase);
    }
  }
  const promises: string[] = ["will win", "guaranteed", "earn $"];
  for (const word of promises) {
    if (value.includes(word)) {
      throw new Error("hook must not promise earnings: " + word);
    }
  }
}

checkHonesty(hook);
const checked: string = checkHook(hook);
const targetDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(targetDir, { recursive: true });
const targetFile: string = path.join(targetDir, "entry.txt");
fs.writeFileSync(targetFile, checked, "utf8");
console.log("saved hook (" + [...checked].length + " chars) to " + targetFile);
