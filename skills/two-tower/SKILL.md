---
name: two-tower
description: "When the user wants to configure, train, test, or export Two-Tower recommender models: dual-encoder recommendations with H2O frames and dot-product scoring. For LoRA recommender, see lora. For algorithm selection, see algorithm-recommend. Also /ecosystem:two-tower."
argument-hint: "[operation: config|train|test|export] [config_id]"
---

# Two-Tower

Configure, train, test, and export Two-Tower recommender models. This skill handles the full Two-Tower lifecycle including H2O frames, dot-product scoring, and embedding export.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Two-Tower Configs

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/two-tower/configs
```

## Create or Upsert a Config

Required: `name`. Optional: `description`, `project_id`, `engine` (`h2o`, `pytorch_notebooks`, `pytorch_mlrun`), `source` (database, collection, predictor, from_date, to_date), `features`, `keys`, `training`, `embedding_export`, `offer_matrix_id`, `config_id`. There is no `predictor_collection` or `parameters` field.

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my_two_tower",
    "engine": "h2o",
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
  $BASE/public/v1/two-tower/configs
```

## Get One Config

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/two-tower/configs/{config_id}
```

## Update a Config

The update body requires `name`. Read the config first and send it back with your changes.

```bash
curl -X PUT \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my_two_tower",
    "training": {"epochs": 10}
  }' \
  $BASE/public/v1/two-tower/configs/{config_id}
```

## List Predictors

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/two-tower/predictors
```

This lists distinct predictors in a flatten collection.

## Get Predictor Date Bounds

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/two-tower/predictor-date-bounds?predictor=customer_id
```

This returns date bounds for a predictor slice.

## Preview Flatten Schema

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "predictor": "customer_id",
    "from_date": "2026-01-01",
    "to_date": "2026-12-31"
  }' \
  $BASE/public/v1/two-tower/preview-schema
```

## Prepare Feature Frame

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "predictor": "customer_id",
    "from_date": "2026-01-01",
    "to_date": "2026-12-31",
    "destination_frame": "two_tower_features"
  }' \
  $BASE/public/v1/two-tower/prepare-feature-frame
```

This creates an H2O feature frame without training.

## Generate Python Script

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "config": {
      "name": "my_two_tower",
      "source": {"predictor": "customer_id"}
    }
  }' \
  $BASE/public/v1/two-tower/generate-python
```

This generates a Python script and API explanation for the full pipeline. The body takes the config document as `config`, not a `config_id`.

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
  $BASE/public/v1/two-tower/train
```

## List Training Runs

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/two-tower/runs
```

This lists recent Two-Tower training runs.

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
  $BASE/public/v1/two-tower/concept-test
```

This ranks offers for one customer (sync). `run_id` is required; get it from `GET /public/v1/two-tower/runs`.

## Export Embeddings

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "config_id": "config_id",
    "run_id": "run_id",
    "user_collection": "two_tower_user_embeddings",
    "item_collection": "two_tower_item_embeddings"
  }' \
  $BASE/public/v1/two-tower/export-embeddings
```

This exports user/item embeddings to Mongo.

## Batch Score

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "config_id": "config_id",
    "run_id": "run_id",
    "top_k": 10,
    "scores_collection": "two_tower_scores"
  }' \
  $BASE/public/v1/two-tower/batch-score
```

This batch scores top-K offers to a Mongo collection.

## MCP Tools Used

- `predictor_aggregator` — call aggregator for unique list of predictors

## REST Endpoints Used

- `GET /public/v1/two-tower/configs` — list configs
- `POST /public/v1/two-tower/configs` — create or upsert config
- `GET /public/v1/two-tower/configs/{id}` — get config
- `PUT /public/v1/two-tower/configs/{id}` — update config
- `GET /public/v1/two-tower/predictors` — list predictors
- `GET /public/v1/two-tower/predictor-date-bounds` — predictor date bounds
- `POST /public/v1/two-tower/preview-schema` — preview flatten schema
- `POST /public/v1/two-tower/prepare-feature-frame` — prepare feature frame
- `POST /public/v1/two-tower/generate-python` — generate Python script
- `POST /public/v1/two-tower/train` — start training
- `GET /public/v1/two-tower/runs` — list runs
- `POST /public/v1/two-tower/concept-test` — concept test
- `POST /public/v1/two-tower/export-embeddings` — export embeddings
- `POST /public/v1/two-tower/batch-score` — batch score

## Related Skills

- `lora` — for LoRA recommender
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
- Ensure the H2O frame is prepared

**Export fails:**
- Verify the collection exists
- Check that the credential has write permissions
- Ensure the training completed successfully

**Batch score fails:**
- Verify the config is trained
- Check that the top_k value is reasonable
- Ensure the credential has permissions