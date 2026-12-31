---
name: workbench-explore
description: "When the user wants to connect to their ecosystem.ai instance, verify it's working, or explore what's available: navigate the Workbench, describe the instance, and understand the platform structure. Also /ecosystem:workbench-explore."
argument-hint: "[server URL] [API key or JWT]"
---

# Workbench Explore

Connect to your ecosystem.ai Workbench instance, verify it's healthy, and explore what's available on the platform.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
   - Cloud: `https://<their-instance>.ecosystem.ai`
   - Local: `http://localhost:<port>`
2. **Credential** — either:
   - Public API key: `ewb_public_...`
   - Workbench JWT: paste from Workbench → Settings → API

Verify the connection:

```bash
curl -s -H "X-API-Key: $KEY" $BASE/public/v1/health
```

If health returns OK, proceed. If not, ask the user to check their install.

## Explore the Platform

### 1. Describe the Environment

Call the MCP tool `describe_environment` to get:

- Agent ready status
- Default generative model
- Mongo connected yes/no
- Open UI screen

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "describe_environment",
    "arguments": {}
  }
}
```

### 2. List Available API Groups

Call the MCP tool `list_api_catalog` to see all reachable API groups and scopes:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "list_api_catalog",
    "arguments": {}
  }
}
```

### 3. Search for Specific Capabilities

Use `search_product` to find specific Workbench surfaces:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "search_product",
    "arguments": { "query": "campaigns" }
  }
}
```

### 4. Get Deep Links

Use `resolve_deep_link` to get validated Workbench UI or developer-docs links:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "resolve_deep_link",
    "arguments": { "target": "campaigns" }
  }
}
```

## MCP Resources

Read these MCP resources for context:

- `ecosystem://environment` — instance state
- `ecosystem://deployments` — deployment names and runtime paths
- `ecosystem://algorithms` — available algorithms
- `ecosystem://workbench` — operator surfaces and paths

## REST Endpoints Used

- `GET /public/v1/health` — verify connection
- `GET /public/v1/me/apis` — list accessible APIs

## Related Skills

- `api-discover` — for detailed API scope exploration
- `algorithm-recommend` — for choosing behavioral AI approaches
- `entity-crud` — for working with entity collections

## Troubleshooting

**Health check fails:**
- Verify the server URL is correct
- Check that the credential is valid
- Ensure the ecosystem instance is running

**MCP connection fails:**
- Verify the MCP endpoint is accessible at `/mcp`
- Check that the credential has MCP permissions
- Try re-initializing the MCP session

**Cannot find certain capabilities:**
- Use `search_product` to search for the capability
- Check `list_api_catalog` to see what's available
- Verify the credential has the necessary scopes