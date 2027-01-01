---
name: money-personality
description: "When the user wants to run Money Personality processing, analyze customer financial disposition, or score money archetypes: Money Personality analysis with six archetypes. For Spend Personality, see spend-personality. For scoring customers, see score-customer. Also /ecosystem:money-personality."
argument-hint: "[collection]"
---

# Money Personality

Run Money Personality processing. Analyze customer financial disposition. Score money archetypes. This skill handles Money Personality analysis with six refreshable archetypes.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## Start Money Personality Processing

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "collection": "customer_financial_data"
  }' \
  $BASE/public/v1/money-personality/process
```

This starts the Money Personality processing job. The OpenAPI spec leaves this request body open, so the exact required fields are not documented there. Read an existing Money Personality config (`GET /public/v1/spend-personality/configs?algorithm_name=money_personality`) and confirm the field names with the user before running; needs live write test.

## REST Endpoints Used

- `POST /public/v1/money-personality/process` — start processing job

## Related Skills

- `spend-personality` — for Spend Personality analysis
- `enrichment` — for enriching customer data
- `score-customer` — for scoring customers

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Processing writes personality results.** Confirm the source and output collections with the user first.

## Troubleshooting

**Processing job fails:**
- Verify the collection exists
- Check that the data is valid
- Ensure the credential has permissions

**Results are empty:**
- Verify the customer data has financial information
- Check that the processing job completed successfully
- Ensure the collection has sufficient data