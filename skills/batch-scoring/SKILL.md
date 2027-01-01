---
name: batch-scoring
description: "When the user wants to score many customers in a background job, monitor progress, or run batch scoring: score multiple customers asynchronously. For scoring a single customer, see score-customer. For choosing which algorithm to deploy, see algorithm-recommend. Also /ecosystem:batch-scoring."
argument-hint: "[deployment name] [customer list or criteria]"
---

# Batch Scoring

Score many customers in a background job. Monitor progress and retrieve results. This is useful for scoring entire customer bases or large segments.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## Start a Batch Scoring Job

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "runtime_url": "http://ecosystem-runtime:8091",
    "campaign_id": "bank_recommender",
    "channel": "app",
    "number_offers": 4,
    "source": {
      "database": "banking",
      "collection": "customers",
      "customer_field": "customer_id"
    },
    "target": {
      "database": "banking",
      "collection": "batch_scores"
    }
  }' \
  $BASE/public/v1/batch-scoring/jobs
```

Required fields are `runtime_url`, `campaign_id`, `source` and `target`. `source` names where the customers are read from (`database`, `collection` and `customer_field`, all required; optional `pipeline`, `limit` and `dynamic_params`) and `target` where scores are written (`database` and `collection`). Optional: `channel` (web, app, api, mobile, whatsapp, ussd, email, other), `subcampaign`, `number_offers` (default 10), `concurrency`, `timeout_s`. There is no `deployment` or `customer_ids` field. Get the runtime URL from `get_deployment_info`.

This returns a `job_id` for monitoring.

## Check Job Progress

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/batch-scoring/jobs/{job_id}
```

This returns the job status, progress, and results when complete.

## REST Endpoints Used

- `POST /public/v1/batch-scoring/jobs` — start batch scoring job
- `GET /public/v1/batch-scoring/jobs/{job_id}` — check job progress

## Related Skills

- `score-customer` — for scoring a single customer
- `algorithm-recommend` — choose which algorithm to deploy
- `enrichment` — enrich customer data before scoring

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **A batch job scores many customers and writes results.** Confirm the source, target and campaign with the user before starting it.

## Troubleshooting

**Job fails to start:**
- Verify the deployment name is correct
- Check that the source and target database and collection exist
- Ensure the credential has scoring permissions

**Job takes too long:**
- Check the number of customers being scored
- Verify the deployment is running
- Review the runtime configuration

**Results are empty:**
- Verify the customers have sufficient data
- Check that the deployment is configured correctly
- Ensure the job completed successfully