---
name: spend-personality
description: "When the user wants to configure and run Spend Personality pipelines, compute drift, or analyze customer spending behavior: Spend Personality analysis. For Money Personality, see money-personality. For scoring customers, see score-customer. Also /ecosystem:spend-personality."
argument-hint: "[operation: configure|run|drift]"
---

# Spend Personality

Configure and run Spend Personality pipelines. Compute drift. Analyze customer spending behavior. This skill handles the full Spend Personality lifecycle.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Spend Personality Configs

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/spend-personality/configs
```

## Create or Upsert a Config

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my_spend_personality",
    "collection": "customer_transactions",
    "parameters": {}
  }' \
  $BASE/public/v1/spend-personality/configs
```

## Get One Config

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/spend-personality/configs/{config_id}
```

## Start a Pipeline Run

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "config_id": "config_id",
    "mode": "phased"
  }' \
  $BASE/public/v1/spend-personality/runs
```

Modes:
- `phased` — phased pipeline run
- `full` — full pipeline run

## Compute Personality Drift

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "collection": "customer_demographics",
    "drift_type": "spend"
  }' \
  $BASE/public/v1/spend-personality/drift
```

This computes per-customer personality drift onto the customer collection.

## REST Endpoints Used

- `GET /public/v1/spend-personality/configs` — list configs
- `POST /public/v1/spend-personality/configs` — create or upsert config
- `GET /public/v1/spend-personality/configs/{config_id}` — get config
- `POST /public/v1/spend-personality/runs` — start pipeline run
- `POST /public/v1/spend-personality/drift` — compute drift

## Related Skills

- `money-personality` — for Money Personality analysis
- `enrichment` — for enriching customer data
- `score-customer` — for scoring customers

## Troubleshooting

**Pipeline run fails:**
- Verify the config is correct
- Check that the source data exists
- Ensure the credential has permissions

**Drift computation fails:**
- Verify the collection exists
- Check that the drift type is valid
- Ensure the credential has write permissions