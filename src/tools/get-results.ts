import * as fs from 'fs';
import * as path from 'path';

export interface TestResult {
  total: number;
  passed: number;
  failed: number;
  skipped: number;
  duration: number;
  failures: Array<{
    test: string;
    error: string;
    file: string;
  }>;
}

export function getResults(reportPath?: string): TestResult {
  const defaultPath = path.join(process.cwd(), 'test-results', 'results.json');
  const filePath = reportPath || defaultPath;

  if (!fs.existsSync(filePath)) {
    throw new Error(`No test results found at ${filePath}. Run tests first.`);
  }

  const raw = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  const result: TestResult = {
    total: raw.stats?.expected || 0,
    passed: raw.stats?.expected - raw.stats?.unexpected || 0,
    failed: raw.stats?.unexpected || 0,
    skipped: raw.stats?.skipped || 0,
    duration: raw.stats?.duration || 0,
    failures: []
  };

  // Extract failure details
  if (raw.suites) {
    extractFailures(raw.suites, result.failures);
  }

  return result;
}

function extractFailures(
  suites: any[],
  failures: TestResult['failures']
): void {
  for (const suite of suites) {
    for (const spec of suite.specs || []) {
      for (const test of spec.tests || []) {
        if (test.status === 'unexpected') {
          failures.push({
            test: spec.title,
            file: suite.file || 'unknown',
            error: test.results?.[0]?.error?.message || 'Unknown error'
          });
        }
      }
    }
    if (suite.suites) {
      extractFailures(suite.suites, failures);
    }
  }
}