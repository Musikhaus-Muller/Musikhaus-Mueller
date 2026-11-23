import { createExtract } from 'node:zlib';
import { createReadStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';

export async function extractZip(zipPath, fsApi = fs, pathApi = path) {
  const extractDir = await fsApi.mkdtemp(pathApi.join(os.tmpdir(), 'desktop-verify-'));
  const { extract } = await import('node:child_process');
  // Use system unzip for simplicity and reliability
  const { spawn } = await import('node:child_process');
  await new Promise((resolve, reject) => {
    const child = spawn('unzip', ['-q', '-o', zipPath, '-d', extractDir], { stdio: 'inherit' });
    child.once('exit', code => code === 0 ? resolve() : reject(new Error(`unzip failed with code ${code}`)));
  });
  return extractDir;
}