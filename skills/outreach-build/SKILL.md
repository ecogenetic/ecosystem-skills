---
name: outreach-build
description: "When the user wants to build email outreach campaigns from templates, configure audience, copy, or recommenders, or run outreach campaigns: email outreach campaign building. For governed campaign management, see campaign-manage. For campaign generation, see campaign-generate. Also /ecosystem:outreach-build."
argument-hint: "[template] [audience] [copy]"
---

# Outreach Build

Build email outreach campaigns from templates. Configure audience, copy, and recommenders. Approve, compile, and run outreach campaigns. This skill handles the full outreach campaign lifecycle.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Outreach Templates

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_outreach_templates",
    "arguments": {}
  }
}
```

This lists email outreach archetypes, exposed params, channel profiles, and audiences.

## Inspect Outreach Campaign

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "inspect_outreach_campaign",
    "arguments": { "campaign_id": "campaign_id" }
  }
}
```

This reads one email campaign's audience, copy, recommenders, approval, and runs.

## Build Outreach Campaign

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "build_outreach_campaign",
    "arguments": {
      "template": "recommender",
      "audience": "active_customers",
      "copy": "Check out our new credit card offers",
      "confirm": true
    }
  }
}
```

This creates an email outreach campaign from a template, personality send-time, or custom prompt.

### Via REST

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "template": "recommender",
    "audience": "active_customers",
    "copy": "Check out our new credit card offers"
  }' \
  $BASE/public/v1/campaigns/from-template
```

## Configure Outreach Campaign

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "configure_outreach_campaign",
    "arguments": {
      "campaign_id": "campaign_id",
      "audience": "segmented_audience",
      "copy": "Updated copy",
      "recommenders": ["bank_recommender"],
      "pacing": "gradual",
      "confirm": true
    }
  }
}
```

This changes audience, copy, recommenders, pacing, waits, or test settings. Re-approves and recompiles unless the caller turns that off.

## Run Outreach Campaign

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "run_outreach_campaign",
    "arguments": {
      "campaign_id": "campaign_id",
      "mode": "sample",
      "confirm": true
    }
  }
}
```

Modes:
- `sample` — run a sample
- `production` — run production

This approves, compiles, and triggers a sample or production email campaign run.

## Get Outreach Run Status

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "get_outreach_run_status",
    "arguments": { "campaign_id": "campaign_id" }
  }
}
```

This reads run progress, messaging rates, and pending outreach continuations.

## MCP Tools Used

- `list_outreach_templates` — list templates
- `inspect_outreach_campaign` — inspect campaign
- `build_outreach_campaign` — build campaign (requires `confirm: true`)
- `configure_outreach_campaign` — configure campaign (requires `confirm: true`)
- `run_outreach_campaign` — run campaign (requires `confirm: true`)
- `get_outreach_run_status` — get run status

## REST Endpoints Used

- `POST /public/v1/campaigns/from-template` — create from template

## Related Skills

- `campaign-manage` — for governed campaign management
- `campaign-generate` — for campaign generation
- `campaign-channels` — for managing delivery channels

## Troubleshooting

**Cannot build campaign:**
- Verify the template exists
- Check that the credential has write permissions
- Ensure the audience is valid

**Cannot run campaign:**
- Verify the campaign is approved
- Check that the campaign is compiled
- Ensure the credential has run permissions

**Run fails:**
- Verify the audience is valid
- Check that the copy is correct
- Ensure the runtime is running