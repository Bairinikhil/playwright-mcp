#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

import { runTests } from './tools/run-tests.js';
import { listTests } from './tools/list-tests.js';
import { getResults } from './tools/get-results.js';
import { inspectFailure } from './tools/inspect-failure.js';
import { getCoverage } from './tools/get-coverage.js';

const server = new Server(
  { name: 'playwright-mcp', version: '1.0.0' },
  { capabilities: { tools: {} } }
);

// List all available tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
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
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    let result: string;

    switch (name) {
      case 'run_tests':
        result = await runTests(args as any);
        break;
      case 'list_tests':
        const files = await listTests((args as any)?.testDir);
        result = files.join('\n') || 'No test files found.';
        break;
      case 'get_results':
        const testResult = getResults((args as any)?.reportPath);
        result = JSON.stringify(testResult, null, 2);
        break;
      case 'inspect_failure':
        result = await inspectFailure((args as any).testName);
        break;
      case 'get_coverage':
        result = await getCoverage();
        break;
      default:
        throw new Error(`Unknown tool: ${name}`);
    }

    return { content: [{ type: 'text', text: result }] };
  } catch (error: any) {
    return {
      content: [{ type: 'text', text: `Error: ${error.message}` }],
      isError: true
    };
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('playwright-mcp server running on stdio');
}

main().catch(console.error);