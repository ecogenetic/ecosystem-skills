---
name: catalog-agents
description: "When the user wants to list, select, switch, or explain catalog agents in an MCP session: manage catalog agents. Catalog agents limit the MCP session to a specific tool pack. Also /ecosystem:catalog-agents."
argument-hint: "[action: list|select|clear|explain]"
---

# Catalog Agents

List, select, switch, and explain catalog agents in an MCP session. Catalog agents limit the session to a specific tool pack, making it easier to work with focused capabilities.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Catalog Agents

Call the MCP tool `list_catalog_agents` to see all available agents:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_catalog_agents",
    "arguments": {}
  }
}
```

This returns agent IDs and the MCP tools in each pack.

## Select a Catalog Agent

Call the MCP tool `select_catalog_agent` to limit the session to one agent:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "select_catalog_agent",
    "arguments": { "agent_id": "campaign-outreach" }
  }
}
```

After selecting an agent, only that agent's tools are available in the session. Use an agent id from `list_catalog_agents`, and only one whose tools list is not empty (`callable: true`). Selecting requires the `Mcp-Session-Id` header.

## Clear the Selected Agent

Call the MCP tool `clear_catalog_agent` to return to the full tool list:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "clear_catalog_agent",
    "arguments": {}
  }
}
```

This requires the `Mcp-Session-Id` header.

## Explain a Catalog Agent

Call the MCP tool `explain_catalog_agent` to understand how to use the selected agent:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "explain_catalog_agent",
    "arguments": {}
  }
}
```

This is read-only and does not change the campaign or session state.

## MCP Resources

Read the `ecosystem://agents` resource to see agent IDs and tool packs:

```javascript
// MCP resource read
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "resources/read",
  "params": {
    "uri": "ecosystem://agents"
  }
}
```

## MCP Prompts

The `use_an_agent` prompt walks through the steps:

1. List agents
2. Select an agent
3. Use the agent's tools
4. Clear the agent

## MCP Tools Used

- `list_catalog_agents` — list available agents
- `select_catalog_agent` — limit session to one agent
- `clear_catalog_agent` — return to full tool list
- `explain_catalog_agent` — explain how to use the selected agent

## Related Skills

- `workbench-explore` — for exploring the platform
- `campaign-manage` — for campaign operations
- `ontology-manage` — for ontology operations

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.

## Troubleshooting

**Cannot select an agent:**
- Verify the agent ID is correct
- Check that the agent exists on your instance
- Ensure the credential has permissions for that agent

**Agent tools not available after selection:**
- Verify the agent was selected successfully
- Check that the agent has tools in its pack
- Try clearing and re-selecting the agent

**Cannot clear the agent:**
- Ensure the `Mcp-Session-Id` header is included
- Verify the session is still active
- Try re-initializing the MCP session