import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

export interface RunResult {
  output: string;
  exitCode: number;
}

export async function runPlaywright(
  args: string[],
  options: { cwd?: string; env?: NodeJS.ProcessEnv } = {}
): Promise<RunResult> {
  const cwd = options.cwd ?? process.cwd();
  const env = options.env ?? process.env;

  try {
    const { stdout, stderr } = await execFileAsync(
      "npx",
      ["playwright", ...args],
      { cwd, env, maxBuffer: 10 * 1024 * 1024 }
    );
    return { output: stdout + stderr, exitCode: 0 };
  } catch (err: any) {
    const output = (err.stdout ?? "") + (err.stderr ?? "");
    return { output: output || err.message, exitCode: err.code ?? 1 };
  }
}
