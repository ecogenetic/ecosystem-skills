---
name: score-customer
description: "When the user wants to score a customer, get recommendations for a person, or see what the model predicts for a specific customer: real-time scoring on a deployed Ecosystem runtime. Returns ranked offers with scores. Close the loop with send_feedback after the operator accepts an offer. For batch scoring, see batch-scoring. For choosing which algorithm to deploy, see algorithm-recommend. Also /ecosystem:score-customer."
argument-hint: "[deployment name] [customer identifier]"
---

# Score Customer

Score one customer on a deployed Ecosystem runtime and get ranked recommendations. Close the loop with feedback to improve the model over time.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Deployments

Call the MCP tool `list_deployments` to find available deployments:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_deployments",
    "arguments": {}
  }
}
```

This returns deployment names, UUIDs, runtime URLs, campaign names, and endpoints.

## Get Deployment Info

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "get_deployment_info",
    "arguments": { "deployment_name": "bank_recommender" }
  }
}
```

## Get Deployment Schema

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "get_deployment_schema",
    "arguments": { "deployment_name": "bank_recommender" }
  }
}
```

This describes what inputs the deployment expects and what outputs it produces.

## Score a Customer

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "score_customer",
    "arguments": {
      "deployment_name": "bank_recommender",
      "customer_id": "12345",
      "number_offers": 4,
      "channel": "app"
    }
  }
}
```

This calls the Ecosystem Runtime to generate personalized recommendations for the specified customer using the configured models. The MCP tool takes `deployment_name`. The REST endpoint `POST /public/v1/predictions/run` uses different field names: `campaign` (the deployment/campaign name) and `customer`, with optional `channel` and `numberoffers` (a string).

### Via REST

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"campaign": "bank_recommender", "customer": "12345", "channel": "app", "numberoffers": "4"}' \
  $BASE/public/v1/predictions/run
```

## Send Feedback (Close the Loop)

After the operator accepts an offer, send feedback to improve the model:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "send_feedback",
    "arguments": {
      "deployment_name": "bank_recommender",
      "uuid": "scoring-uuid",
      "offer_name": "credit_card_offer",
      "channel_name": "app"
    }
  }
}
```

`send_feedback` takes `deployment_name`, `uuid` (from the scoring response), `offer_name`, and optionally `channel_name` and `transaction_id`. It has no `customer_id` or `accepted` argument. This tracks which recommendations were accepted by customers, enabling the reinforcement learning algorithms to improve over time.

## MCP Resources

Read `ecosystem://deployments` to see deployment names, runtime paths, campaigns, and endpoint types.

## MCP Tools Used

- `list_deployments` — discover deployments
- `get_deployment_info` — deployment details
- `get_deployment_schema` — input/output schema
- `score_customer` — run scoring
- `send_feedback` — close the loop

## REST Endpoints Used

- `POST /public/v1/predictions/run` — run prediction

## Related Skills

- `algorithm-recommend` — choose which algorithm to deploy
- `batch-scoring` — score many customers at once
- `runtime-testing` — validate the deployment before scoring

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Scoring and feedback write runtime logs and train the model.** Score only on the deployment the user named, and send feedback only after the user confirms the offer was accepted.

## Troubleshooting

**Scoring fails:**
- Verify the deployment name is correct
- Check that the customer ID exists
- Ensure the deployment is running

**No recommendations returned:**
- Verify the customer has sufficient data
- Check that the deployment is configured correctly
- Ensure the credential has scoring permissions

**Feedback not improving model:**
- Verify the feedback is being sent correctly
- Check that the deployment is learning
- Review the algorithm's convergence settings