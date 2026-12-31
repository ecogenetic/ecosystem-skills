---
name: campaign-propose
description: "When the user wants to draft parameter updates, launch proposals, or stop proposals for human approval: governed campaign proposals. For managing existing campaigns, see campaign-manage. For generating new campaigns, see campaign-generate. Also /ecosystem:campaign-propose."
argument-hint: "[operation: update|launch|stop] [campaign_id]"
---

# Campaign Propose

Draft parameter updates, launch proposals, and stop proposals for human approval. This skill handles governed campaign proposals with two-level approvals.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## Propose Parameter Update

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "campaign_propose_update",
    "arguments": {
      "campaign_id": "campaign_id",
      "parameters": {
        "channel": "email",
        "audience": "active_customers"
      }
    }
  }
}
```

This creates a draft parameter update for human confirmation. Note: `confirm=true` is ignored for proposals.

## Propose Launch

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "campaign_propose_launch",
    "arguments": {
      "campaign_id": "campaign_id"
    }
  }
}
```

This creates a gated launch proposal for human confirmation in Campaign Workspace.

## Propose Stop

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "campaign_propose_stop",
    "arguments": {
      "campaign_id": "campaign_id",
      "run_id": "run_id"
    }
  }
}
```

This creates a gated stop proposal for human confirmation in Campaign Workspace.

## MCP Tools Used

- `campaign_propose_update` — draft parameter update
- `campaign_propose_launch` — draft launch proposal
- `campaign_propose_stop` — draft stop proposal

## Related Skills

- `campaign-manage` — for managing existing campaigns
- `campaign-generate` — for generating new campaigns
- `campaign-channels` — for managing delivery channels

## Troubleshooting

**Proposal not created:**
- Verify the campaign ID is correct
- Check that the credential has proposal permissions
- Ensure the campaign is in a state that allows proposals

**Proposal not approved:**
- Proposals require human confirmation in Campaign Workspace
- Check that the approver has the necessary permissions
- Verify the proposal is valid