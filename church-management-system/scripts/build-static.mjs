import { cpSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const source = resolve("static");
const output = resolve("out");

mkdirSync(output, { recursive: true });
cpSync(source, output, { recursive: true, force: true });

console.log("Static demo site copied to out/");
