<img width="1440" height="1040" alt="image" src="https://github.com/user-attachments/assets/2bb117c0-02eb-49f0-bbc3-106c808f877b" />

# playwright-mcp

> Let AI agents run and manage your Playwright tests

`playwright-mcp` is an MCP (Model Context Protocol) server that exposes your
Playwright test suite as tools, so AI agents like Claude Code, Cursor, and
Windsurf can run tests, inspect failures, and manage your suite programmatically.

 This MCP server works in any MCP client (Claude Desktop, Cursor, Windsurf, any future AI tool) without needing
  terminal access, just by exposing clean tools

  So your MCP server is more useful when:
  1. The AI client doesn't have terminal/bash access (like Claude Desktop app — it has no terminal, codex etc only MCP tools)
  2. You want a clean, portable interface that works across any AI tool
  3. You're building something where other developers plug in their own Playwright projects and the AI runs their tests

## Install

```bash
npm install -g playwright-mcp
```

## Setup with Claude Code

Add to your `claude_desktop_config.json`:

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

## Setup with Cursor

Add to your `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "playwright-mcp"
    }
  }
}
```

## Tools

| Tool | Description |
|------|-------------|
| `run_tests` | Run all tests or a specific file |
| `list_tests` | List all test files in your project |
| `get_results` | Get pass/fail summary of last run |
| `inspect_failure` | Deep dive into a specific failing test |
| `get_coverage` | Get coverage summary |

## Example Usage

Once connected, ask your AI agent:

- *"Run all the tests and tell me what's failing"*
- *"List all test files in the project"*
- *"Inspect the failure in the login test"*
- *"Run only the auth tests"*

## Why playwright-mcp?

AI agents write code — but they had no way to verify it. `playwright-mcp`
closes that loop. Your agent can now run tests, see failures, and fix them
in the same flow.

## Requirements

- Node.js 18+
- Playwright installed in your project (`npm install @playwright/test`)

## License

MIT
