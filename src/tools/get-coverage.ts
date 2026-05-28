import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function getCoverage(): Promise<string> {
  try {
    const { stdout } = await execAsync(
      'npx playwright test --reporter=list 2>&1 | tail -20',
      { cwd: process.cwd(), timeout: 120000 }
    );
    return stdout || 'No coverage data found. Run tests first.';
  } catch (error: any) {
    return error.stdout || 'Could not retrieve coverage.';
  }
}