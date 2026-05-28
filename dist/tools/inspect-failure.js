"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inspectFailure = inspectFailure;
const child_process_1 = require("child_process");
const util_1 = require("util");
const execAsync = (0, util_1.promisify)(child_process_1.exec);
async function inspectFailure(testName) {
    // Run just the failing test with full output
    try {
        const { stdout, stderr } = await execAsync(`npx playwright test --grep "${testName}" --reporter=list`, { cwd: process.cwd(), timeout: 60000 });
        return `Test: ${testName}\n\nOutput:\n${stdout}\n\nErrors:\n${stderr}`;
    }
    catch (error) {
        return `Test: ${testName}\n\nFailure Output:\n${error.stdout}\n\nError:\n${error.stderr}`;
    }
}
