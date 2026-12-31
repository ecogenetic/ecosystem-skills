---
name: campaign-channels
description: "When the user wants to manage delivery channels (email, WhatsApp, SMS, push, webhook, CSV) for campaigns: campaign channel management. For campaign generation, see campaign-generate. For campaign management, see campaign-manage. Also /ecosystem:campaign-channels."
argument-hint: "[operation: list|get|set] [campaign_id]"
---

# Campaign Channels

Manage delivery channels (email, WhatsApp, SMS, push, webhook, CSV) for campaigns. This skill handles campaign channel configuration and selection.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Campaign Channel Catalog

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_campaign_channel_catalog",
    "arguments": {}
  }
}
```

This lists the platform campaign delivery channel catalog. Returns Workbench-owned channel ids (email, whatsapp, whatsapp_local, sms, push, python, webhook, web, csv) with labels and dispatch types.

### Via REST

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/channel-catalog
```

## Get Campaign Channels

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "get_campaign_channels",
    "arguments": { "campaign_id": "campaign_id" }
  }
}
```

This gets a campaign's published channel options, current selection, and send_track.

### Via REST

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/campaigns/{campaign_id}/channels
```

## Set Campaign Channel Selection

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "set_campaign_channel_selection",
    "arguments": {
      "campaign_id": "campaign_id",
      "option_ids": ["email", "whatsapp"],
      "confirm": true
    }
  }
}
```

This sets Campaign Management channel selection for a campaign. Option IDs must match published cm_channel_options ids.

### Via REST

```bash
curl -X PUT \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"option_ids": ["email", "whatsapp"]}' \
  $BASE/public/v1/campaigns/{campaign_id}/channel-selection
```

## List Custom Channel Modules

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "list_custom_channel_modules",
    "arguments": {}
  }
}
```

This lists Python custom channel modules (for campaign python channel). Modules must implement send_campaign_message for live campaign dispatch.

## REST Endpoints Used

- `GET /public/v1/campaigns/channel-catalog` — list channel catalog
- `GET /public/v1/campaigns/{id}/channels` — get campaign channels
- `PUT /public/v1/campaigns/{id}/channel-selection` — set channel selection

## MCP Tools Used

- `list_campaign_channel_catalog` — list channel catalog
- `get_campaign_channels` — get campaign channels
- `set_campaign_channel_selection` — set channel selection (requires `confirm: true`)
- `list_custom_channel_modules` — list custom channel modules

## Related Skills

- `campaign-generate` — for campaign generation
- `campaign-manage` — for campaign management
- `outreach-build` — for outreach campaign building

## Troubleshooting

**Cannot set channel selection:**
- Verify the option IDs are valid
- Check that the credential has write permissions
- Ensure the campaign is in a state that allows channel changes

**Channel not available:**
- Verify the channel is in the catalog
- Check that the channel is configured on the instance
- Ensure the credential has permissions for that channel