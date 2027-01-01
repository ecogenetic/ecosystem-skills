---
name: ontology-mappings
description: "When the user wants to map ontology classes to Mongo or Trino fields, suggest matches, or validate mappings: ontology-to-data field mapping. For ontology CRUD, see ontology-manage. For querying data via ontology, see ontology-query. Also /ecosystem:ontology-mappings."
argument-hint: "[ontology id] [target: mongo|trino]"
---

# Ontology Mappings

Map ontology classes to Mongo or Trino fields. Suggest matches. Validate mappings. A mapping document holds `target` (`type`, `database`, `collection`), `class_mappings` and `field_mappings`. The MCP create and update tools take that document as `body`. The exact REST body shape is not described in the OpenAPI spec; the REST examples mirror the stored document and need a live write test. This skill handles the full mapping lifecycle.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Ontology Mappings

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_ontology_mappings",
    "arguments": { "ontology_id": "ontology_id" }
  }
}
```

### Via REST

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/mappings
```

## Suggest Mappings for One Target

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "suggest_ontology_mappings",
    "arguments": {
      "ontology_id": "ontology_id",
      "target": {
        "type": "mongodb",
        "database": "my_database",
        "collection": "my_collection"
      },
      "confirm": true
    }
  }
}
```

### Via REST

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"target": {"type": "mongodb", "database": "my_database", "collection": "my_collection"}}' \
  $BASE/public/v1/ontology/ontology_id/mappings/suggest
```

## Suggest Mappings Across Multiple Targets

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "suggest_ontology_mappings_multi",
    "arguments": {
      "ontology_id": "ontology_id",
      "targets": [
        {"type": "mongodb", "database": "db1", "collection": "col1"},
        {"type": "mongodb", "database": "db2", "collection": "col2"}
      ],
      "confirm": true
    }
  }
}
```

### Via REST

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"targets": [...]}' \
  $BASE/public/v1/ontology/ontology_id/mappings/suggest-multi
```

## Create a Mapping

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "create_ontology_mapping",
    "arguments": {
      "ontology_id": "ontology_id",
      "body": {
        "name": "Customer mapping",
        "target": {"type": "mongodb", "database": "my_database", "collection": "my_collection"},
        "field_mappings": [
          {"ontology_local_name": "customerId", "field": "customer_id", "status": "mapped"}
        ]
      },
      "confirm": true
    }
  }
}
```

### Via REST

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "Customer mapping", "target": {"type": "mongodb", "database": "my_database", "collection": "my_collection"}, "field_mappings": [{"ontology_local_name": "customerId", "field": "customer_id", "status": "mapped"}]}' \
  $BASE/public/v1/ontology/ontology_id/mappings
```

## Update a Mapping

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "update_ontology_mapping",
    "arguments": {
      "ontology_id": "ontology_id",
      "mapping_id": "mapping_id",
      "body": {
        "field_mappings": [
          {"ontology_local_name": "customerId", "field": "updated_field", "status": "mapped"}
        ]
      },
      "confirm": true
    }
  }
}
```

### Via REST

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"field_mappings": [{"ontology_local_name": "customerId", "field": "updated_field", "status": "mapped"}]}' \
  $BASE/public/v1/ontology/ontology_id/mappings/mapping_id
```

## Delete a Mapping

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "delete_ontology_mapping",
    "arguments": {
      "ontology_id": "ontology_id",
      "mapping_id": "mapping_id",
      "confirm": true
    }
  }
}
```

### Via REST

```bash
curl -X DELETE \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/mappings/mapping_id
```

## Export Mapping TTL

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/mappings/mapping_id/export
```

## Project CM Concepts from Mapping

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/mappings/mapping_id/cm-concepts
```

## REST Endpoints Used

- `GET /public/v1/ontology/{id}/mappings` — list mappings
- `POST /public/v1/ontology/{id}/mappings` — create mapping
- `POST /public/v1/ontology/{id}/mappings/suggest` — suggest for one target
- `POST /public/v1/ontology/{id}/mappings/suggest-multi` — suggest across targets
- `GET /public/v1/ontology/{id}/mappings/{mapping_id}` — get mapping
- `POST /public/v1/ontology/{id}/mappings/{mapping_id}` — update mapping
- `DELETE /public/v1/ontology/{id}/mappings/{mapping_id}` — delete mapping
- `GET /public/v1/ontology/{id}/mappings/{mapping_id}/export` — export TTL
- `GET /public/v1/ontology/{id}/mappings/{mapping_id}/cm-concepts` — project CM concepts

## MCP Tools Used

- `list_ontology_mappings` — list mappings
- `suggest_ontology_mappings` — suggest for one target (requires `confirm: true`)
- `suggest_ontology_mappings_multi` — suggest across targets (requires `confirm: true`)
- `create_ontology_mapping` — create mapping (requires `confirm: true`)
- `update_ontology_mapping` — update mapping (requires `confirm: true`)
- `delete_ontology_mapping` — delete mapping (requires `confirm: true`)

## Related Skills

- `ontology-manage` — for ontology CRUD
- `ontology-query` — for natural-language data access
- `data-import` — for importing data

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Suggest writes a draft mapping.** Review suggestions with the user before accepting them; queries only use Accepted mappings.

## Troubleshooting

**Suggestions don't match:**
- Verify the target database and collection exist
- Check that the ontology has classes that match the data
- Try suggesting with different targets

**Cannot create mapping:**
- Verify the class and field exist in the ontology
- Check that the target is valid
- Ensure the credential has write permissions

**Export fails:**
- Verify the mapping exists
- Check that the credential has read permissions
- Ensure the mapping is in a valid state