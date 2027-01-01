---
name: lora
description: "When the user wants to configure, train, test LoRA models, or generate Python/notebooks: LoRA recommender with Nomic embeddings and low-rank residual for catalog retrieval. For Two-Tower recommender, see two-tower. For algorithm selection, see algorithm-recommend. Also /ecosystem:lora."
argument-hint: "[operation: config|train|test|generate] [config_id]"
---

# LoRA

Configure, train, and test LoRA models. Generate Python and notebooks. This skill handles the full LoRA lifecycle including Nomic embeddings, low-rank residual, and catalog retrieval.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List LoRA Configs

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/lora/configs
```

## Create or Upsert a Config

Required: `name`. Optional: `description`, `project_id`, `source` (database, collection, predictor, dates), `features`, `keys`, `training`, `embedding_export`, `offer_matrix_id`, `config_id`. There is no `predictor_collection` or `parameters` field.

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my_lora",
    "source": {
      "database": "logging",
      "collection": "runtime_flatten",
      "predictor": "customer_id"
    },
    "features": {
      "user_features": [],
      "item_features": [],
      "target_column": "accepted"
    },
    "keys": {
      "customer_key_field": "customer_id",
      "offer_key_field": "offer"
    }
  }' \
  $BASE/public/v1/lora/configs
```

## Get One Config

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/lora/configs/{config_id}
```

## Update a Config

The update body requires `name`. Read the config first and send it back with your changes.

```bash
curl -X PUT \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my_lora",
    "training": {"epochs": 25}
  }' \
  $BASE/public/v1/lora/configs/{config_id}
```

## List Predictors

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/lora/predictors
```

This lists distinct predictors in a flatten collection.

## Get Predictor Date Bounds

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/lora/predictor-date-bounds?predictor=customer_id
```

## List Training Runs

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/lora/runs
```

This lists recent LoRA training runs.

## Generate Python Script

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "config": {
      "name": "my_lora",
      "source": {"predictor": "customer_id"}
    }
  }' \
  $BASE/public/v1/lora/generate-python
```

This generates a Python script and API explanation. The body takes the config document as `config`, not a `config_id`. The notebook endpoint also takes `config`.

## Generate Notebook

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "config": {
      "name": "my_lora",
      "source": {"predictor": "customer_id"}
    },
    "notebook_name": "lora_train.ipynb"
  }' \
  $BASE/public/v1/lora/generate-notebook
```

This generates a full-pipeline LoRA notebook.

## Start Training

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "config_id": "config_id",
    "predictor": "customer_id",
    "from_date": "2026-01-01",
    "to_date": "2026-12-31"
  }' \
  $BASE/public/v1/lora/train
```

## Concept Test (Rank Offers)

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "config_id": "config_id",
    "run_id": "run_id",
    "customer_id": "12345"
  }' \
  $BASE/public/v1/lora/concept-test
```

This ranks offers for one customer (sync). `run_id` is required; get it from `GET /public/v1/lora/runs`.

## Export Embeddings

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "config_id": "config_id",
    "run_id": "run_id",
    "user_collection": "lora_user_embeddings",
    "item_collection": "lora_item_embeddings"
  }' \
  $BASE/public/v1/lora/export-embeddings
```

This exports embeddings to Mongo.

## Batch Score

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "config_id": "config_id",
    "run_id": "run_id",
    "top_k": 10,
    "scores_collection": "lora_scores"
  }' \
  $BASE/public/v1/lora/batch-score
```

This batch scores top-K offers to a Mongo collection.

## REST Endpoints Used

- `GET /public/v1/lora/configs` — list configs
- `POST /public/v1/lora/configs` — create or upsert config
- `GET /public/v1/lora/configs/{id}` — get config
- `PUT /public/v1/lora/configs/{id}` — update config
- `GET /public/v1/lora/predictors` — list predictors
- `GET /public/v1/lora/predictor-date-bounds` — predictor date bounds
- `GET /public/v1/lora/runs` — list runs
- `POST /public/v1/lora/generate-python` — generate Python script
- `POST /public/v1/lora/generate-notebook` — generate notebook
- `POST /public/v1/lora/train` — start training
- `POST /public/v1/lora/concept-test` — concept test
- `POST /public/v1/lora/export-embeddings` — export embeddings
- `POST /public/v1/lora/batch-score` — batch score

## Related Skills

- `two-tower` — for Two-Tower recommender
- `algorithm-recommend` — for algorithm selection
- `score-customer` — for scoring customers

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Training, export and batch scoring are long jobs that write collections.** Confirm the config, run and target collections with the user before starting them.

## Troubleshooting

**Training fails:**
- Verify the config is correct
- Check that the predictor data exists
- Ensure the Nomic embeddings are available

**Generation fails:**
- Verify the config exists
- Check that the credential has permissions
- Ensure the config is in a valid state

**Export fails:**
- Verify the collection exists
- Check that the credential has write permissions
- Ensure the training completed successfully