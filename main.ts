import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const inputDir = '/input';
const outputDir = '/output';

mkdirSync(outputDir, { recursive: true });

const files = readdirSync(inputDir);
const inFile = files[0];
const inPath = inputDir + '/' + inFile;
const outFile = inFile.replace(/\.in$/, '.out');
const outPath = outputDir + '/' + outFile;

const buf = readFileSync(inPath);
const len = buf.length;

let count = 0;
let sum = 0;
let min = 0;
let max = 0;
let hasFirst = false;

let i = 0;
while (i < len) {
    const c = buf[i];
    if (c === 0x20 || c === 0x09 || c === 0x0A || c === 0x0D || c === 0x0B || c === 0x0C) {
        i++;
        continue;
    }

    let neg = false;
    if (c === 0x2D) { neg = true; i++; }

    let val = 0;
    while (i < len) {
        const d = buf[i];
        if (d < 0x30 || d > 0x39) break;
        val = val * 10 + (d - 0x30);
        i++;
    }

    if (neg) val = -val;

    if (!hasFirst) {
        min = val;
        max = val;
        hasFirst = true;
    } else {
        if (val < min) min = val;
        if (val > max) max = val;
    }

    count++;
    sum += val;
}

const output = count + '\n' + sum + '\n' + min + '\n' + max + '\n';
writeFileSync(outPath, output);
