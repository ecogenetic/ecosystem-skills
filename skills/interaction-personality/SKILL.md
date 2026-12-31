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

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my_interaction_personality",
    "collection": "customer_interactions",
    "parameters": {}
  }' \
  $BASE/public/v1/interaction-personality/configs
```

## Update a Config

```bash
curl -X PUT \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"parameters": {}}' \
  $BASE/public/v1/interaction-personality/configs/{config_id}
```

## Delete a Config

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
    "events": [
      {"customer_id": "12345", "event_type": "click", "timestamp": "2026-01-01T00:00:00Z"}
    ]
  }' \
  $BASE/public/v1/interaction-personality/events
```

## Flush Queued Events

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/interaction-personality/events/flush
```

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