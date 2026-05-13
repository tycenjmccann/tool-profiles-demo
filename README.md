# Tool Profiles Demo

A simple static website used to demonstrate **ABCA Dynamic Tool Profiles**.

## What This Demonstrates

When a task is submitted with a `--tool-profile`, the autonomous agent receives:
- **Cedar policies** — fine-grained tool authorization (e.g., block destructive commands)
- **MCP servers** — additional tool capabilities (e.g., linting, formatting)
- **Skills** — domain-specific knowledge (e.g., React patterns)

## Profiles Configured

| Profile | Cedar Policy | MCP Servers | Skills |
|---------|-------------|-------------|--------|
| `frontend` | Blocks `rm -rf`, restricts to web files | `eslint-mcp` | `react-patterns` |
| `backend` | Default (no extra restrictions) | — | — |

## Usage

```bash
bgagent submit --repo tycenjmccann/tool-profiles-demo \
  --tool-profile frontend \
  --description "Add a dark mode toggle button"
```
