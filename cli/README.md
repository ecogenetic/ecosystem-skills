# ecosystem CLI

Zero-dependency command-line interface for [ecosystem.ai](https://ecosystem.ai). Talks to your Workbench over the same MCP and REST surfaces the agent skills use.

Requires **Node.js 22+** (uses global `fetch`; 22 is the oldest still-patched LTS line). No other dependencies.

## Install

```bash
npm install -g @ecogenetic/ecosystem-cli
```

Or from a clone of the ecosystem-skills repo (development):

```bash
npm install -g ./cli
```

## Connect

```bash
ecosystem connect --url https://your-instance.ecosystem.ai --key ewb_public_...
```

Verifies `/public/v1/health`, opens an MCP session, and saves the connection to
`~/.ecosystem/config.json` (mode `600`). Credentials can also come from the
environment, which takes precedence over the saved config:

```bash
export ECOSYSTEM_URL=https://your-instance.ecosystem.ai
export ECOSYSTEM_API_KEY=ewb_public_...
```

## Commands

| Command | What it does |
|---------|--------------|
| `ecosystem status` | Instance, health, and MCP session check |
| `ecosystem deployments` | List available deployments |
| `ecosystem score --deployment <name> --customer <id> [--offers N] [--channel app]` | Score a customer in real time |
| `ecosystem feedback --deployment <name> --uuid <uuid> --offer <offer> [--channel app]` | Send feedback on a score |
| `ecosystem templates` | List solution templates |
| `ecosystem generate project --template <id> [--confirm]` | Create a project from a solution template |
| `ecosystem generate campaign --prompt "..." [--database db] [--collection col] [--confirm]` | Plan — and with `--confirm` create — a campaign |
| `ecosystem campaigns [--search <text>]` | List campaigns |
| `ecosystem call <tool> [--args '<json>']` | Call any MCP tool directly |
| `ecosystem help` | Usage |

## Safety model

- **Writes require an explicit `--confirm`.** `generate` without it prints the
  plan and any clarifying questions, then stops. The server enforces the same
  rule (`confirm=true`), so the CLI is a convenience, not a bypass.
- **Campaign generation follows the platform protocol**:
  `check_generate_intent` → `analyze_generate` → review → `execute_generate`.
  Clarifying questions (database, collection, customer field, budget) are
  surfaced before anything is created.
- **Credentials stay local**: `~/.ecosystem/config.json` at mode `600`, or
  environment variables. Nothing is committed or sent anywhere else.

## How it maps to the platform

The CLI is a thin client over the Workbench MCP endpoint (`/mcp`, JSON-RPC
2.0, `X-API-Key` auth, `Mcp-Session-Id` header) and the public REST API
(`GET /public/v1/health`). Every command corresponds to a skill in
[`skills/`](../skills): `score` → [score-customer](../skills/score-customer/SKILL.md),
`generate` → [campaign-generate](../skills/campaign-generate/SKILL.md) /
[algorithm-recommend](../skills/algorithm-recommend/SKILL.md), and so on.