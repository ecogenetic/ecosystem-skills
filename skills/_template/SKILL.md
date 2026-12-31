---
name: <skill-name>
description: "When the user wants <trigger phrases>. <What it does>. <What it produces>. For <related task>, see <related-skill>. Also /ecosystem:<skill-name>."
argument-hint: "<what the agent should ask for>"
---

# <Skill Title>

<One-paragraph summary of what this skill does and produces.>

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
   - Cloud: `https://<their-instance>.ecosystem.ai`
   - Local: `http://localhost:<port>`
2. **Credential** — either:
   - Public API key: `ewb_public_...`
   - Workbench JWT: paste from Workbench → Settings → API
3. **Installation path** (local only) — path to their ecosystem install.

Verify the connection:

```bash
curl -s -H "X-API-Key: $KEY" $BASE/public/v1/health
```

If health returns OK, proceed. If not, ask the user to check their install.

## <Main Runbook>

<Step-by-step instructions the agent follows. Each step: call MCP tool / make REST call / ask user / check result.>

## MCP Tools Used

- `tool_name` — what it does in this skill's context

## REST Endpoints Used

- `METHOD /path` — what it does

## Related Skills

- `<related-skill>` — when to use instead

## Troubleshooting

Common failures and fixes.