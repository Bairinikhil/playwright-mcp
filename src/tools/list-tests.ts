import { glob } from 'glob';
import * as path from 'path';

export async function listTests(testDir?: string): Promise<string[]> {
  const dir = testDir || process.cwd();
  const patterns = [
    '**/*.spec.ts',
    '**/*.spec.js',
    '**/*.test.ts',
    '**/*.test.js'
  ];

  const files: string[] = [];
  for (const pattern of patterns) {
    const found = await glob(pattern, {
      cwd: dir,
      ignore: ['**/node_modules/**', '**/dist/**']
    });
    
    // Explicit type added to 'f' to guarantee resolution of TS7006
    files.push(...(found as string[]).map((f: string) => path.join(dir, f)));
  }

  return [...new Set(files)]; // deduplicate
}