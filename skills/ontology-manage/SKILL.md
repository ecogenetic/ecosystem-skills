---
name: ontology-manage
description: "When the user wants to create, update, or delete ontologies, generate ontologies from data sources, version and publish ontologies: ontology CRUD and lifecycle management. For mapping ontology to data fields, see ontology-mappings. For querying data via ontology, see ontology-query. Also /ecosystem:ontology-manage."
argument-hint: "[ontology name] [operation: list|create|update|delete|version|publish]"
---

# Ontology Manage

Create, update, and delete ontologies. Generate ontologies from data sources. Version and publish ontologies. This skill handles the full ontology lifecycle.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Ontologies

### Via MCP

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_ontologies",
    "arguments": {}
  }
}
```

### Via REST

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology
```

## Describe an Ontology

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "describe_ontology",
    "arguments": { "ontology_id": "ontology_id" }
  }
}
```

## Create an Ontology

### Via MCP (requires confirm=true)

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "create_ontology",
    "arguments": {
      "body": {
        "name": "My Ontology",
        "description": "My custom ontology",
        "format": "turtle",
        "content": "@prefix : <...> ."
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
  -d '{"name": "My Ontology", "format": "turtle", "content": "..."}' \
  $BASE/public/v1/ontology
```

## Generate Ontology from Data Source

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "create_ontology_from_data_source",
    "arguments": {
      "database": "my_database",
      "collection": "my_collection",
      "name": "Generated Ontology",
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
  -d '{"database": "my_database", "collection": "my_collection", "name": "Generated Ontology"}' \
  $BASE/public/v1/ontology/from-data-source
```

## Update an Ontology

### Via MCP (requires confirm=true)

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "update_ontology",
    "arguments": {
      "ontology_id": "ontology_id",
      "body": {
        "name": "Updated Name"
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
  -d '{"name": "Updated Name"}' \
  $BASE/public/v1/ontology/ontology_id
```

## Delete an Ontology

Describe the ontology with `describe_ontology` first, show the user its name and mapping count, and delete only after an explicit yes that names it.

### Via MCP (requires confirm=true)

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "delete_ontology",
    "arguments": {
      "ontology_id": "ontology_id",
      "confirm": true
    }
  }
}
```

### Via REST

```bash
curl -X DELETE \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id
```

## Validate Ontology

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/validate
```

## Convert Ontology Format

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"format": "json-ld"}' \
  $BASE/public/v1/ontology/ontology_id/convert
```

## Export Ontology

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/export
```

## List Ontology Versions

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/versions
```

## Save Ontology Version Snapshot

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/versions
```

## Publish Candidate Version

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/versions/publish
```

## Check Evolution Trigger

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/evolution/trigger
```

## Start Evolution Run

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/evolution/runs
```

## Assess Complexity (L1-L5)

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/complexity
```

## Compile Governed CRUD Plan

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/ontology/ontology_id/crud-plan
```

## MCP Tools Used

- `list_ontologies` — list ontologies
- `describe_ontology` — describe one ontology
- `create_ontology` — create ontology (requires `confirm: true`)
- `update_ontology` — update ontology (requires `confirm: true`)
- `delete_ontology` — delete ontology (requires `confirm: true`)
- `create_ontology_from_data_source` — generate from MongoDB (requires `confirm: true`)

## REST Endpoints Used

- `GET /public/v1/ontology` — list ontologies
- `POST /public/v1/ontology` — create ontology
- `GET /public/v1/ontology/{id}` — get ontology
- `POST /public/v1/ontology/{id}` — update ontology
- `DELETE /public/v1/ontology/{id}` — delete ontology
- `POST /public/v1/ontology/{id}/validate` — validate
- `POST /public/v1/ontology/{id}/convert` — convert format
- `GET /public/v1/ontology/{id}/export` — export
- `GET /public/v1/ontology/{id}/versions` — list versions
- `POST /public/v1/ontology/{id}/versions` — save version
- `POST /public/v1/ontology/{id}/versions/publish` — publish version
- `GET /public/v1/ontology/{id}/evolution/trigger` — evolution trigger
- `POST /public/v1/ontology/{id}/evolution/runs` — start evolution
- `POST /public/v1/ontology/{id}/complexity` — complexity assessment
- `POST /public/v1/ontology/{id}/crud-plan` — CRUD plan

## Related Skills

- `ontology-mappings` — for mapping ontology to data fields
- `ontology-query` — for natural-language data access
- `data-import` — for importing data

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Publishing and evolution change what other tools rely on.** Publish a candidate version or start an evolution run only after the user agrees.

## Troubleshooting

**Cannot create ontology:**
- Verify the name is unique
- Check that the format is valid (turtle, json-ld, etc.)
- Ensure the credential has write permissions

**Validation fails:**
- Check that the ontology content is valid RDF/SHACL
- Verify all prefixes are declared
- Ensure classes and properties are well-formed

**Cannot publish version:**
- Verify the version is in candidate state
- Check that the credential has publish permissions
- Ensure the ontology is valid