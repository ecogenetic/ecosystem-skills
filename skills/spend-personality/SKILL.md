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

Required: `name` and `algorithm_name` (`spend_personality`, `money_personality` or `sentimental_equilibrium`). Optional: `source_mode`, `database`, `collection_in`, `collection_out`, `group_field`, `category_field`, `filter_pipeline`, `search_filter`, `personality_type`, `execution_mode`, `config_data`. There is no `collection` or `parameters` field.

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my_spend_personality",
    "algorithm_name": "spend_personality",
    "database": "banking",
    "collection_in": "customer_transactions",
    "collection_out": "spend_personality_scores",
    "group_field": "customer",
    "category_field": "category"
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
    "algorithm_config_id": "config_id",
    "project_id": "project_id",
    "week_start_day": "monday",
    "phases": []
  }' \
  $BASE/public/v1/spend-personality/runs
```

Required: `algorithm_config_id`. Optional: `running_config_id`, `project_id`, `week_start_day` (`monday` or `sunday`), `bracket_start`, `bracket_end`, `bracket_id`, `phases`, `correlation_id`. There is no `config_id` or `mode` field; the run is phased or full according to `phases` and the config.

## Compute Personality Drift

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "database": "banking",
    "demographic_collection": "customer_demographics",
    "group_field": "customer",
    "sources": [
      {"collection": "spend_personality_weekly", "algorithm": "spend_personality", "interval": "weekly", "period_field": "year_week"}
    ]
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

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Runs and drift write score collections.** Confirm the config and output collections with the user before starting them.

## Troubleshooting

**Pipeline run fails:**
- Verify the config is correct
- Check that the source data exists
- Ensure the credential has permissions

**Drift computation fails:**
- Verify the database and demographic collection exist
- Check that each source names a real score collection, algorithm, interval and period field
- Ensure the credential has write permissions