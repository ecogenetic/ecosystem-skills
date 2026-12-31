---
name: api-discover
description: "When the user wants to discover which API groups and scopes their credential can reach: list all reachable API groups with scopes. For connecting to the platform, see workbench-explore. Also /ecosystem:api-discover."
argument-hint: "[]"
---

# API Discover

List all reachable API groups and scopes for the current credential. This helps you understand what capabilities your credential can access.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List API Catalog

Call the MCP tool `list_api_catalog` to see all reachable API groups:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_api_catalog",
    "arguments": {}
  }
}
```

This returns a grouped catalog of all API groups with their scopes.

## Expand a Specific Group

To see the details of one API group, pass the group name:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "list_api_catalog",
    "arguments": { "group": "public-campaigns" }
  }
}
```

## Check Your Access

Call the REST endpoint to see what APIs your credential can access:

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/me/apis
```

This returns the list of accessible API groups and their scopes.

## Common API Groups

- `public-health` — health check
- `public-auth` — authentication
- `public-campaigns` — campaign management
- `public-ontology` — ontology management
- `public-entities` — entity CRUD
- `public-data-management` — database and collection management
- `public-two-tower` — Two-Tower recommender
- `public-lora` — LoRA model training
- `public-simulations` — simulation engine
- `public-networks` — network jobs and graphs

## MCP Tools Used

- `list_api_catalog` — list all reachable API groups with scopes

## REST Endpoints Used

- `GET /public/v1/health` — verify connection
- `GET /public/v1/me/apis` — list accessible APIs

## Related Skills

- `workbench-explore` — for connecting and exploring the platform
- `entity-crud` — for working with entity collections
- `campaign-manage` — for campaign operations

## Troubleshooting

**Cannot see certain API groups:**
- Your credential may not have the necessary scopes
- Ask your administrator to grant additional scopes
- Check that the API group exists on your instance

**API calls fail with 403:**
- Your credential lacks the necessary scope for that operation
- Use `list_api_catalog` to see what scopes you have
- Request additional scopes from your administrator