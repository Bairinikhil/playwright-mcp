#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("@modelcontextprotocol/sdk/server/index.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const types_js_1 = require("@modelcontextprotocol/sdk/types.js");
const run_tests_js_1 = require("./tools/run-tests.js");
const list_tests_js_1 = require("./tools/list-tests.js");
const get_results_js_1 = require("./tools/get-results.js");
const inspect_failure_js_1 = require("./tools/inspect-failure.js");
const get_coverage_js_1 = require("./tools/get-coverage.js");
const server = new index_js_1.Server({ name: 'playwright-mcp', version: '1.0.0' }, { capabilities: { tools: {} } });
// List all available tools
server.setRequestHandler(types_js_1.ListToolsRequestSchema, async () => ({
    tools: [
        {
            name: 'run_tests',
            description: 'Run Playwright tests. Optionally specify a test file or project.',
            inputSchema: {
                type: 'object',
                properties: {
                    testFile: { type: 'string', description: 'Path to specific test file (optional)' },
                    project: { type: 'string', description: 'Playwright project name (optional)' },
                    headed: { type: 'boolean', description: 'Run in headed mode (optional)' }
                }
            }
        },
        {
            name: 'list_tests',
            description: 'List all test files in the project.',
            inputSchema: {
                type: 'object',
                properties: {
                    testDir: { type: 'string', description: 'Directory to search (optional, defaults to cwd)' }
                }
            }
        },
        {
            name: 'get_results',
            description: 'Get the results of the last test run with pass/fail summary.',
            inputSchema: {
                type: 'object',
                properties: {
                    reportPath: { type: 'string', description: 'Path to JSON report (optional)' }
                }
            }
        },
        {
            name: 'inspect_failure',
            description: 'Get detailed failure information for a specific failing test.',
            inputSchema: {
                type: 'object',
                required: ['testName'],
                properties: {
                    testName: { type: 'string', description: 'Name or grep pattern of the failing test' }
                }
            }
        },
        {
            name: 'get_coverage',
            description: 'Get a summary of test coverage across the project.',
            inputSchema: {
                type: 'object',
                properties: {}
            }
        }
    ]
}));
// Handle tool calls
server.setRequestHandler(types_js_1.CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        let result;
        switch (name) {
            case 'run_tests':
                result = await (0, run_tests_js_1.runTests)(args);
                break;
            case 'list_tests':
                const files = await (0, list_tests_js_1.listTests)(args?.testDir);
                result = files.join('\n') || 'No test files found.';
                break;
            case 'get_results':
                const testResult = (0, get_results_js_1.getResults)(args?.reportPath);
                result = JSON.stringify(testResult, null, 2);
                break;
            case 'inspect_failure':
                result = await (0, inspect_failure_js_1.inspectFailure)(args.testName);
                break;
            case 'get_coverage':
                result = await (0, get_coverage_js_1.getCoverage)();
                break;
            default:
                throw new Error(`Unknown tool: ${name}`);
        }
        return { content: [{ type: 'text', text: result }] };
    }
    catch (error) {
        return {
            content: [{ type: 'text', text: `Error: ${error.message}` }],
            isError: true
        };
    }
});
// Start server
async function main() {
    const transport = new stdio_js_1.StdioServerTransport();
    await server.connect(transport);
    console.error('playwright-mcp server running on stdio');
}
main().catch(console.error);
