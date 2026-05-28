"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runTests = runTests;
const child_process_1 = require("child_process");
const util_1 = require("util");
const execAsync = (0, util_1.promisify)(child_process_1.exec);
async function runTests(input) {
    const args = ['npx', 'playwright', 'test'];
    if (input.testFile)
        args.push(input.testFile);
    if (input.project)
        args.push('--project', input.project);
    if (input.headed)
        args.push('--headed');
    // always output JSON reporter for parsing
    args.push('--reporter=json');
    try {
        const { stdout, stderr } = await execAsync(args.join(' '), {
            cwd: process.cwd(),
            timeout: 120000 // 2 min timeout
        });
        return stdout || stderr;
    }
    catch (error) {
        // Playwright exits with non-zero on test failures — that's OK
        return error.stdout || error.stderr || error.message;
    }
}
