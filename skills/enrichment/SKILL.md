---
name: enrichment
description: "When the user wants to enrich customer data with dates, MCC codes, or personality drift: run enrichment modules and pipelines. For scoring customers, see score-customer. For importing data, see data-import. Also /ecosystem:enrichment."
argument-hint: "[enrichment type] [collection]"
---

# Enrichment

Enrich customer data with dates, MCC codes, or personality drift. This skill runs enrichment modules and pipelines on collections.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## Date Enrichment

Add derived date fields (year_week, day of week, holidays) for each listed source field. `date_fields` is a comma-separated string of source field names; the derived fields are chosen by the server. `country` (default ZA) sets the public holidays. Optional `pipeline` is a JSON aggregation pipeline string used as a pre-filter:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "date_enrich",
    "arguments": {
      "database": "banking",
      "collection": "customer_transactions",
      "date_fields": "transaction_date",
      "country": "ZA"
    }
  }
}
```

This returns a `job_id` — poll `get_enrichment_job` until complete.

## MCC Enrichment

Look up merchant category codes and write spend_type, category, subcategory, description, and category_tree. `attribute` is the MCC source field. Optional `find` (JSON filter) or `pipeline` (JSON aggregation pipeline string) limit the rows:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "mcc_enrich",
    "arguments": {
      "database": "banking",
      "collection": "customer_transactions",
      "attribute": "mcc_code"
    }
  }
}
```

Blank or missing codes receive default values.

## Personality Drift

Compute per-customer personality drift onto demographic collections:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "personality_drift",
    "arguments": {
      "database": "banking",
      "demographic_collection": "customer_demographics",
      "sources": "[{\"collection\": \"spend_personality_weekly\", \"algorithm\": \"spend_personality\", \"interval\": \"weekly\", \"period_field\": \"year_week\"}]",
      "group_field": "customer"
    }
  }
}
```

`sources` is a JSON array string of `{collection, algorithm, interval, period_field}` naming the weekly/monthly spend and money score collections to read. The job writes a nested personality_drift object onto `demographic_collection`.

## Check Enrichment Job Status

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "get_enrichment_job",
    "arguments": { "job_id": "job_id" }
  }
}
```

## MCP Tools Used

- `date_enrich` — queue date enrichment
- `mcc_enrich` — queue MCC corpus enrichment
- `personality_drift` — queue personality drift
- `get_enrichment_job` — check job status

## REST Endpoints Used

- `GET /public/v1/jobs/{job_id}` — check job status

## Related Skills

- `score-customer` — for scoring customers
- `data-import` — for importing data
- `spend-personality` — for spend personality analysis

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Enrichment jobs write new fields onto collections.** Confirm the database, collection and source fields with the user before queueing a job.
- **Prompt Enrichment** (`test_prompt_enrichment`, `run_prompt_enrichment`) is not covered here yet; both need `confirm: true`.

## Troubleshooting

**Enrichment job fails:**
- Verify the source field exists
- Check that the collection has data
- Ensure the credential has write permissions

**Enrichment takes too long:**
- Check the number of records being enriched
- Verify the runtime is running
- Review the enrichment configuration

**Results are empty:**
- Verify the source data is valid
- Check that the enrichment module is configured correctly
- Ensure the job completed successfully