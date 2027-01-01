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
    "arguments": {}
  }
}
```

`campaign_approvals_status` takes no arguments. It lists Gate 1, Gate 2, and pending draft approval status across the campaigns in scope. For one campaign's gates, use `campaign_readiness` with `campaign_id`.

## View Campaign Results

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "campaign_results",
    "arguments": {}
  }
}
```

`campaign_results` takes no arguments and reads native campaign results, messaging rates, and KPI summaries across scoped campaigns. For one run, use `GET /public/v1/campaigns/runs/{run_id}/measurement`.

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

Triggering starts a real campaign run. Do not call it directly when the governed path is available: use `campaign-propose` (`campaign_propose_launch`) so a human confirms the launch in Campaign Workspace. Call trigger only when the user explicitly asks and confirms.

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/{campaign_id}/trigger
```

## Stop Campaign Run

Prefer `campaign_propose_stop` (see campaign-propose) so a human confirms the stop. Stop directly only when the user explicitly asks and confirms.

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/runs/{run_id}/stop
```

## Get Run Progress

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/runs/{run_id}/progress
```

## Get Run Measurement

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/runs/{run_id}/measurement
```

## REST Endpoints Used

- `GET /public/v1/campaigns` — list campaigns
- `GET /public/v1/campaigns/{id}` — get campaign
- `PUT /public/v1/campaigns/{id}` — update campaign
- `GET /public/v1/campaigns/{id}/runs` — list runs
- `GET /public/v1/campaigns/runs/{run_id}` — get run
- `GET /public/v1/campaigns/runs/{run_id}/progress` — run progress
- `GET /public/v1/campaigns/runs/{run_id}/measurement` — run measurement
- `POST /public/v1/campaigns/runs/{run_id}/stop` — stop run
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

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Approvals belong to people.** Never approve a campaign (`POST .../approve`) or launch, trigger or stop one without the user's explicit yes. Prefer proposals through campaign-propose.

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