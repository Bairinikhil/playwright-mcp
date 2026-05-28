import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export interface FailureDetail {
  testName: string;
  file: string;
  error: string;
  stackTrace: string;
  screenshotPath?: string;
  suggestion: string;
}

export async function inspectFailure(testName: string): Promise<string> {
  // Run just the failing test with full output
  try {
    const { stdout, stderr } = await execAsync(
      `npx playwright test --grep "${testName}" --reporter=list`,
      { cwd: process.cwd(), timeout: 60000 }
    );
    return `Test: ${testName}\n\nOutput:\n${stdout}\n\nErrors:\n${stderr}`;
  } catch (error: any) {
    return `Test: ${testName}\n\nFailure Output:\n${error.stdout}\n\nError:\n${error.stderr}`;
  }
}