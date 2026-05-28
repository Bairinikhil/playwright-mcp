import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export interface RunTestsInput {
  testFile?: string;      // optional: run specific file
  project?: string;       // optional: run specific project
  headed?: boolean;       // optional: run headed mode
}

export async function runTests(input: RunTestsInput): Promise<string> {
  const args = ['npx', 'playwright', 'test'];

  if (input.testFile) args.push(input.testFile);
  if (input.project) args.push('--project', input.project);
  if (input.headed) args.push('--headed');

  // always output JSON reporter for parsing
  args.push('--reporter=json');

  try {
    const { stdout, stderr } = await execAsync(args.join(' '), {
      cwd: process.cwd(),
      timeout: 120000 // 2 min timeout
    });
    return stdout || stderr;
  } catch (error: any) {
    // Playwright exits with non-zero on test failures — that's OK
    return error.stdout || error.stderr || error.message;
  }
}