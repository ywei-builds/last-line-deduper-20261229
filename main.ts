import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = '/input';
let inputPath: string;
let outputPath: string;

try {
  const inputName = readdirSync(inputDir).find((name) => name.endsWith('.in'));
  if (inputName === undefined) throw new Error('No .in file found in /input');
  inputPath = join(inputDir, inputName);
  outputPath = join('/output', inputName.slice(0, -3) + '.out');
} catch (error) {
  if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  inputPath = './input/test.in';
  outputPath = './output/test.out';
}

const input = readFileSync(inputPath);
const lastLineByContent = new Map<string, [number, number]>();

let lineStart = 0;
while (lineStart < input.length) {
  const lineEnd = input.indexOf(10, lineStart);
  lastLineByContent.set(input.toString('utf8', lineStart, lineEnd), [lineStart, lineEnd]);
  lineStart = lineEnd + 1;
}

const lines = Array.from(lastLineByContent.values());
lines.sort((a, b) => a[0] - b[0]);

const chunks: Buffer[] = new Array(lines.length);
for (let i = 0; i < lines.length; i++) {
  const [start, end] = lines[i];
  chunks[i] = input.subarray(start, end + 1);
}

mkdirSync(join(outputPath, '..'), { recursive: true });
writeFileSync(outputPath, Buffer.concat(chunks));
