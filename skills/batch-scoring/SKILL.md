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
    "deployment": "bank_recommender",
    "customer_ids": ["12345", "12346", "12347"],
    "criteria": {
      "segment": "active_customers"
    }
  }' \
  $BASE/public/v1/batch-scoring/jobs
```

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

## Troubleshooting

**Job fails to start:**
- Verify the deployment name is correct
- Check that the customer IDs or criteria are valid
- Ensure the credential has scoring permissions

**Job takes too long:**
- Check the number of customers being scored
- Verify the deployment is running
- Review the runtime configuration

**Results are empty:**
- Verify the customers have sufficient data
- Check that the deployment is configured correctly
- Ensure the job completed successfully