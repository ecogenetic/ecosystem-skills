---
name: network-selector
description: "When the user wants to plan, validate, save, assign, test, or diagnose network selectors: full lifecycle network selector management. For algorithm selection, see algorithm-recommend. For runtime testing, see runtime-testing. Also /ecosystem:network-selector."
argument-hint: "[operation: list|plan|validate|save|assign|test|diagnose] [config_name]"
---

# Network Selector

Full lifecycle: plan, validate, save, assign, test, diagnose network selectors. This skill handles the complete network selector management including champion-challenger routing, traffic splitting, and diagnostics.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Network Selector Configs

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_network_selector_configs",
    "arguments": {}
  }
}
```

This lists shared Network Selector Configs, or those assigned to project_id.

## Explain Network Selector

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "explain_network_selector",
    "arguments": { "name": "my_selector" }
  }
}
```

This explains a Network Selector Config by name or a type id.

## Plan Network Selector

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "plan_network_selector",
    "arguments": {
      "prompt": "Route online recommender traffic between loss aversion and risk aversion by gender",
      "config_name": "my_selector"
    }
  }
}
```

This returns a read-only prompt plan for a Network Selector Config. `prompt` is required; `config_name`, `project_id` and `type_override` are optional. Explicit `type_override` wins.

## Validate Network Selector

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "validate_network_selector",
    "arguments": { "name": "my_selector" }
  }
}
```

This validates a named config or a config payload. Read-only.

## Save Network Selector

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "save_network_selector",
    "arguments": {
      "config": {
        "name": "my_selector"
      },
      "confirm": true
    }
  }
}
```

This creates or updates a named Network Selector Config. The name goes inside `config`; there is no top-level `name` argument. Optional `project_id` assigns it to a project.

## Fix Network Selector

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "fix_network_selector",
    "arguments": {
      "project_id": "project_id",
      "action": "diagnostics_fix",
      "confirm": true
    }
  }
}
```

This applies a Network Selector diagnostics fix. It takes `project_id` and `action`, not `name` and `fix`. Read the diagnostics from `explain_network_selector` or `validate_network_selector` to find the action name.

## Assign Network Selector

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "assign_network_selector",
    "arguments": {
      "name": "my_selector",
      "project_id": "project_id",
      "confirm": true
    }
  }
}
```

This assigns a named config to a project_id.

## Unassign Network Selector

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "unassign_network_selector",
    "arguments": {
      "name": "my_selector",
      "project_id": "project_id",
      "confirm": true
    }
  }
}
```

This unassigns a named config from a project_id.

## Clone Network Selector

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "clone_network_selector",
    "arguments": {
      "name": "my_selector",
      "new_name": "my_selector_copy",
      "confirm": true
    }
  }
}
```

This clones a config as a new immutable name.

## Remove Network Selector

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 10,
  "method": "tools/call",
  "params": {
    "name": "remove_network_selector",
    "arguments": {
      "name": "my_selector",
      "confirm": true
    }
  }
}
```

This deletes a config when unassigned.

## Test Network Selector

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "tools/call",
  "params": {
    "name": "test_network_selector",
    "arguments": {
      "name": "my_selector",
      "confirm": true
    }
  }
}
```

This live-tests an already-deployed selector and writes contact logs. Optional `customer` (default `network-selector-test`) and `send_response` (default false; true also sends a response). Run it only after the user agrees to a live test.

## Create Networks Job

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "network_analysis",
    "parameters": {}
  }' \
  $BASE/public/v1/networks/jobs
```

## Get Networks Job

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/networks/jobs/{job_id}
```

## Cancel Networks Job

```bash
curl -X DELETE \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/networks/jobs/{job_id}
```

## Get Networks Job Result

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/networks/jobs/{job_id}/result
```

## Get Networks Job Events

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/networks/jobs/{job_id}/events
```

## Get Graph Display

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/networks/graphs/{graph_id}/display
```

## Get Graph Metrics

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/networks/graphs/{graph_id}/metrics
```

## Analyze Graph

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/networks/graphs/{graph_id}/analyze
```

## Temporal Category

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/networks/graphs/{graph_id}/temporal/{category}
```

## MCP Tools Used

- `list_network_selector_configs` — list configs
- `explain_network_selector` — explain config
- `plan_network_selector` — plan config
- `validate_network_selector` — validate config
- `save_network_selector` — save config (requires `confirm: true`)
- `fix_network_selector` — apply fix (requires `confirm: true`)
- `assign_network_selector` — assign to project (requires `confirm: true`)
- `unassign_network_selector` — unassign from project (requires `confirm: true`)
- `clone_network_selector` — clone config (requires `confirm: true`)
- `remove_network_selector` — remove config (requires `confirm: true`)
- `test_network_selector` — live-test (requires `confirm: true`)

## REST Endpoints Used

- `POST /public/v1/networks/jobs` — create job
- `GET /public/v1/networks/jobs/{id}` — get job
- `DELETE /public/v1/networks/jobs/{id}` — cancel job
- `GET /public/v1/networks/jobs/{id}/result` — get result
- `GET /public/v1/networks/jobs/{id}/events` — get events
- `GET /public/v1/networks/graphs/{id}/display` — get display
- `GET /public/v1/networks/graphs/{id}/metrics` — get metrics
- `POST /public/v1/networks/graphs/{id}/analyze` — analyze graph
- `POST /public/v1/networks/graphs/{id}/temporal/{category}` — temporal category

## Related Skills

- `algorithm-recommend` — for algorithm selection
- `runtime-testing` — for runtime testing
- `campaign-manage` — for campaign management

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Assigning a selector changes how a project's traffic is routed.** Confirm the project and selector with the user before assign, unassign, fix or remove.
- **Network jobs** (`POST /public/v1/networks/jobs`) are long background jobs; confirm before starting or cancelling one.

## Troubleshooting

**Validation fails:**
- Verify the config is correct
- Check that all required fields are provided
- Ensure the credential has permissions

**Assignment fails:**
- Verify the project_id exists
- Check that the config is valid
- Ensure the credential has permissions

**Test fails:**
- Verify the selector is deployed
- Check that the runtime is running
- Ensure the credential has permissions