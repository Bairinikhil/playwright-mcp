"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runPlaywright = runPlaywright;
const child_process_1 = require("child_process");
const util_1 = require("util");
const execFileAsync = (0, util_1.promisify)(child_process_1.execFile);
async function runPlaywright(args, options = {}) {
    const cwd = options.cwd ?? process.cwd();
    const env = options.env ?? process.env;
    try {
        const { stdout, stderr } = await execFileAsync("npx", ["playwright", ...args], { cwd, env, maxBuffer: 10 * 1024 * 1024 });
        return { output: stdout + stderr, exitCode: 0 };
    }
    catch (err) {
        const output = (err.stdout ?? "") + (err.stderr ?? "");
        return { output: output || err.message, exitCode: err.code ?? 1 };
    }
}
