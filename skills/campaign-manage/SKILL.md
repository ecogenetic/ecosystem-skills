---
name: campaign-manage
description: "When the user wants to list, inspect, or monitor campaigns, check readiness and approvals, or view campaign results: governed campaign management. For generating new campaigns, see campaign-generate. For proposing campaign updates, see campaign-propose. Also /ecosystem:campaign-manage."
argument-hint: "[operation: list|get|readiness|approvals|results]"
---

# Campaign Manage

List, inspect, and monitor campaigns. Check readiness and approvals. View campaign results. This skill handles governed campaign management with two-level approvals.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Campaigns

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "campaign_list",
    "arguments": {}
  }
}
```

### Via REST

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns
```

## Get Campaign Details

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "campaign_get",
    "arguments": { "campaign_id": "campaign_id" }
  }
}
```

### Via REST

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/{campaign_id}
```

## Check Campaign Readiness

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "campaign_readiness",
    "arguments": { "campaign_id": "campaign_id" }
  }
}
```

This inspects Gate 1 technical approval, Gate 2 business approval, SoD, and readiness.

## Check Approvals Status

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "campaign_approvals_status",
    "arguments": { "campaign_id": "campaign_id" }
  }
}
```

This lists Gate 1, Gate 2, and pending draft approval status.

## View Campaign Results

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "campaign_results",
    "arguments": { "campaign_id": "campaign_id" }
  }
}
```

This reads native campaign results, messaging rates, and KPI summaries.

## List Campaign Calendar Runs

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "campaign_calendar_runs",
    "arguments": {}
  }
}
```

This lists named campaign schedule runs across scoped campaigns.

## Explain Campaign

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/{campaign_id}/explain
```

This returns a plain-language explanation of a campaign.

## Trigger Campaign

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/{campaign_id}/trigger
```

## Stop Campaign Run

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/{campaign_id}/runs/{run_id}/stop
```

## Get Run Progress

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/{campaign_id}/runs/{run_id}/progress
```

## Get Run Measurement

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/{campaign_id}/runs/{run_id}/measurement
```

## REST Endpoints Used

- `GET /public/v1/campaigns` — list campaigns
- `GET /public/v1/campaigns/{id}` — get campaign
- `PUT /public/v1/campaigns/{id}` — update campaign
- `GET /public/v1/campaigns/{id}/runs` — list runs
- `GET /public/v1/campaigns/{id}/runs/{run_id}` — get run
- `GET /public/v1/campaigns/{id}/runs/{run_id}/progress` — run progress
- `GET /public/v1/campaigns/{id}/runs/{run_id}/measurement` — run measurement
- `POST /public/v1/campaigns/{id}/runs/{run_id}/stop` — stop run
- `POST /public/v1/campaigns/{id}/explain` — explain campaign
- `POST /public/v1/campaigns/{id}/trigger` — trigger campaign
- `POST /public/v1/campaigns/{id}/approve` — approve campaign
- `POST /public/v1/campaigns/{id}/compile` — compile campaign

## MCP Tools Used

- `campaign_list` — list campaigns
- `campaign_get` — get campaign details
- `campaign_readiness` — check readiness
- `campaign_approvals_status` — check approvals
- `campaign_results` — view results
- `campaign_calendar_runs` — list calendar runs

## Related Skills

- `campaign-generate` — for generating new campaigns
- `campaign-propose` — for proposing campaign updates
- `campaign-channels` — for managing delivery channels

## Troubleshooting

**Cannot list campaigns:**
- Verify the credential has read permissions
- Check that campaigns exist
- Ensure the Campaign Workspace role is assigned

**Cannot trigger campaign:**
- Verify the campaign is approved
- Check that Gate 1 and Gate 2 approvals are complete
- Ensure the credential has trigger permissions

**Run fails:**
- Verify the campaign is configured correctly
- Check that the audience is valid
- Ensure the runtime is running