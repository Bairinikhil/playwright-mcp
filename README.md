# Playwright MCP

A TypeScript MCP server that gives AI agents a structured interface for running and inspecting Playwright test suites.

Instead of relying on unrestricted terminal access, an MCP-compatible client can invoke focused tools to run tests, discover test files, inspect failures, and summarize results.

## Capabilities

| Tool | Purpose |
| --- | --- |
| `run_tests` | Run an entire Playwright suite or a selected file/project |
| `list_tests` | Discover Playwright test files in a project |
| `get_results` | Summarize the latest JSON test report |
| `inspect_failure` | Rerun or inspect a failing test by name/pattern |
| `get_coverage` | Summarize available coverage output |

## Requirements

- Node.js 18+
- An existing project with `@playwright/test`
- An MCP-compatible client such as Claude Desktop, Cursor, or Windsurf

## Build from source

```bash
git clone https://github.com/Bairinikhil/playwright-mcp.git
cd playwright-mcp
npm install
npm run build
npm link
```

After `npm link`, the `playwright-mcp` command is available locally.

## Configure an MCP client

```json
{
  "mcpServers": {
    "playwright": {
      "command": "playwright-mcp",
      "args": []
    }
  }
}
```

Run the MCP client from, or point it at, a repository containing a Playwright test suite.

## Example prompts

- “Run the authentication tests and summarize any failures.”
- “List all Playwright test files in this project.”
- “Inspect the failing login test and show the useful error details.”
- “Summarize the most recent Playwright JSON report.”

## Development

```bash
npm run build
npm run dev
```

## Roadmap

- Add unit and integration tests for each MCP tool
- Add a sample Playwright fixture project
- Improve path validation and process safety
- Publish versioned releases with installation instructions

## License

MIT

