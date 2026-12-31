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

This starts the Money Personality processing job.

## REST Endpoints Used

- `POST /public/v1/money-personality/process` — start processing job

## Related Skills

- `spend-personality` — for Spend Personality analysis
- `enrichment` — for enriching customer data
- `score-customer` — for scoring customers

## Troubleshooting

**Processing job fails:**
- Verify the collection exists
- Check that the data is valid
- Ensure the credential has permissions

**Results are empty:**
- Verify the customer data has financial information
- Check that the processing job completed successfully
- Ensure the collection has sufficient data