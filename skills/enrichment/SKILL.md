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

Add derived date fields (year_week, day_of_week, holidays) to source fields:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "date_enrich",
    "arguments": {
      "collection": "customer_transactions",
      "source_field": "transaction_date",
      "target_fields": ["year_week", "day_of_week", "is_holiday"]
    }
  }
}
```

This returns a `job_id` — poll `get_enrichment_job` until complete.

## MCC Enrichment

Look up merchant category codes and write spend_type, category, subcategory, description, and category_tree:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "mcc_enrich",
    "arguments": {
      "collection": "customer_transactions",
      "source_field": "mcc_code",
      "target_fields": ["spend_type", "category", "subcategory"]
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
      "collection": "customer_demographics",
      "drift_type": "spend"
    }
  }
}
```

This reads weekly/monthly spend and money score collections and writes a nested personality_drift object.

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