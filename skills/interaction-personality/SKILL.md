---
name: interaction-personality
description: "When the user wants to configure Interaction Personality, ingest and flush events, or analyze customer interaction behavior: Interaction Personality analysis. For Spend Personality, see spend-personality. For Money Personality, see money-personality. Also /ecosystem:interaction-personality."
argument-hint: "[operation: configure|process|events|flush]"
---

# Interaction Personality

Configure Interaction Personality. Ingest and flush events. Analyze customer interaction behavior. This skill handles the full Interaction Personality lifecycle.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Interaction Personality Configs

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/interaction-personality/configs
```

## Create or Upsert a Config

Required: `name`, `interaction_name`, `input` (database, collection and field names) and `output` (database, personality and duration collections). Optional: `description`, `visit_timeout` (default 30), `success_words`, `thresholds`, `weights`, `timestamp_field`, `event_field`, `sequence_field`, `config_id`. There is no `collection` or `parameters` field.

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my_interaction_personality",
    "interaction_name": "app_visits",
    "input": {
      "database": "banking",
      "collection": "customer_interactions",
      "customer_field": "user_id",
      "timestamp_field": "time_stamp",
      "event_field": "sub_event"
    },
    "output": {
      "database": "banking",
      "personality_collection": "interaction_personality",
      "duration_collection": "interaction_duration"
    },
    "visit_timeout": 30
  }' \
  $BASE/public/v1/interaction-personality/configs
```

## Update a Config

The update body needs the same required fields as create: `name`, `interaction_name`, `input` and `output`. Read the config first and send the full document with your changes.

```bash
curl -X PUT \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my_interaction_personality",
    "interaction_name": "app_visits",
    "input": {"database": "banking", "collection": "customer_interactions"},
    "output": {"database": "banking", "personality_collection": "interaction_personality", "duration_collection": "interaction_duration"},
    "visit_timeout": 20
  }' \
  $BASE/public/v1/interaction-personality/configs/{config_id}
```

## Delete a Config

Get the config first, show its name to the user, and delete only after an explicit yes.

```bash
curl -X DELETE \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/interaction-personality/configs/{config_id}
```

## Start Processing Job

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "config_id": "config_id"
  }' \
  $BASE/public/v1/interaction-personality/process
```

## Ingest Events

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "input": {"database": "banking", "collection": "customer_interactions"},
    "interaction_name": "app_visits",
    "events": [
      {"user_id": "12345", "sub_event": "click", "time_stamp": "2026-01-01T00:00:00Z"}
    ]
  }' \
  $BASE/public/v1/interaction-personality/events
```

## Flush Queued Events

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"user_id": "12345"}' \
  $BASE/public/v1/interaction-personality/events/flush
```

Flush requires `user_id` in the body.

This flushes queued Interaction Personality events.

## REST Endpoints Used

- `GET /public/v1/interaction-personality/configs` — list configs
- `POST /public/v1/interaction-personality/configs` — create or upsert config
- `GET /public/v1/interaction-personality/configs/{config_id}` — get config
- `PUT /public/v1/interaction-personality/configs/{config_id}` — update config
- `DELETE /public/v1/interaction-personality/configs/{config_id}` — delete config
- `POST /public/v1/interaction-personality/process` — start processing
- `POST /public/v1/interaction-personality/events` — ingest events
- `POST /public/v1/interaction-personality/events/flush` — flush events

## Related Skills

- `spend-personality` — for Spend Personality analysis
- `money-personality` — for Money Personality analysis
- `enrichment` — for enriching customer data

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.

## Troubleshooting

**Processing job fails:**
- Verify the config is correct
- Check that the source data exists
- Ensure the credential has permissions

**Event ingestion fails:**
- Verify the event format is correct
- Check that the collection exists
- Ensure the credential has write permissions

**Flush fails:**
- Verify there are queued events
- Check that the credential has permissions
- Ensure the runtime is running