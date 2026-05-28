"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCoverage = getCoverage;
const child_process_1 = require("child_process");
const util_1 = require("util");
const execAsync = (0, util_1.promisify)(child_process_1.exec);
async function getCoverage() {
    try {
        const { stdout } = await execAsync('npx playwright test --reporter=list 2>&1 | tail -20', { cwd: process.cwd(), timeout: 120000 });
        return stdout || 'No coverage data found. Run tests first.';
    }
    catch (error) {
        return error.stdout || 'Could not retrieve coverage.';
    }
}
