---
name: entity-crud
description: "When the user wants to create, read, update, or delete entity documents across Workbench collections: CRUD on entity collections including projects, campaigns, deployments, and more. For importing bulk data, see data-import. For querying data via ontology, see ontology-query. Also /ecosystem:entity-crud."
argument-hint: "[collection name] [operation: list|create|read|update|delete] [document]"
---

# Entity CRUD

Create, read, update, and delete entity documents across Workbench collections. Workbench stores data in 31 MongoDB collections including projects, campaigns, deployments, ontologies, and more.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Available Collections

Call the MCP tool `list_entities` to see all available collections:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_entities",
    "arguments": {}
  }
}
```

This returns:

- Collection name
- Label
- Ontology class
- Write tool
- Required JSON fields
- Fields filled on create

## List Entities in a Collection

### Via MCP

`list_entities` takes no arguments and only lists the entity types. To list the documents in one collection, call `entity` with the collection and no `entity_id` and no `body`:

```javascript
// MCP call (read: no entity_id, no body)
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "entity",
    "arguments": { "collection": "projects" }
  }
}
```

### Via REST

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/entities/projects
```

## Count Records

Call the MCP tool `count_records` to get record counts:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "count_records",
    "arguments": { "collection": "projects" }
  }
}
```

## Read a Single Entity

Call the MCP tool `get_record`:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "get_record",
    "arguments": {
      "collection": "projects",
      "entity_id": "6abe1cd2..."
    }
  }
}
```

### Via REST

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/entities/projects/6abe1cd2...
```

## Explain an Entity

Call the MCP tool `explain_entity` to get a read-only explanation:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "explain_entity",
    "arguments": {
      "collection": "projects",
      "entity_id": "6abe1cd2..."
    }
  }
}
```

## Inspect an Entity

Call the MCP tool `inspect_entity` to review an entity from evidence:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "inspect_entity",
    "arguments": {
      "collection": "projects",
      "entity_id": "6abe1cd2..."
    }
  }
}
```

This returns findings, gaps, and valid links.

## Create an Entity

### Via MCP

The `entity` tool has no `operation` or `document` argument. The action comes from which arguments are present: `body` only creates, `entity_id` plus `body` updates, and `entity_id` without `body` deletes. Call `list_entities` first and check `generic_entity_write`; when it is false, use that collection's `write_tool` instead of `entity` (for example `save_network_selector`, `create_ontology`, or `execute_generate` for campaigns).

```javascript
// MCP call (create: body, no entity_id; requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "entity",
    "arguments": {
      "collection": "projects",
      "body": {
        "project_id": "my_project",
        "project_type": "recommendation",
        "purpose": "My recommendation project",
        "description": "A project for recommendations"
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
  -d '{"project_id": "my_project", "project_type": "recommendation"}' \
  $BASE/public/v1/entities/projects
```

## Update an Entity

### Via MCP

Call the MCP tool `entity` with `confirm: true`:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "entity",
    "arguments": {
      "collection": "projects",
      "entity_id": "6abe1cd2...",
      "body": {
        "description": "Updated description"
      },
      "confirm": true
    }
  }
}
```

### Via REST

```bash
curl -X PUT \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"description": "Updated description"}' \
  $BASE/public/v1/entities/projects/6abe1cd2...
```

## Delete an Entity

**Warning:** `entity` with `entity_id` and no `body` is a delete. To read one record, use `get_record` (or `explain_entity`), never `entity` with only an `entity_id`. Before deleting, load the record with `get_record`, show it to the user, and get an explicit yes that names the record. The server refuses the delete unless `confirm: true` is sent, but that flag is not a substitute for the user's yes.

### Via MCP

Call the MCP tool `entity` with `confirm: true`:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "entity",
    "arguments": {
      "collection": "projects",
      "entity_id": "6abe1cd2...",
      "confirm": true
    }
  }
}
```

### Via REST

```bash
curl -X DELETE \
  -H "X-API-Key: $KEY" \
  $BASE/public/v1/entities/projects/6abe1cd2...
```

## Get Related Records

Call the MCP tool `get_related` to load catalog relationships:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 10,
  "method": "tools/call",
  "params": {
    "name": "get_related",
    "arguments": {
      "collection": "projects",
      "entity_id": "6abe1cd2..."
    }
  }
}
```

## Common Collections

- `projects` — project configurations and settings
- `campaigns` — campaign definitions and runs
- `deployments` — deployment configurations
- `ontology` — domain ontologies
- `ontology_mappings` — ontology-to-data mappings
- `networks` — network configurations
- `network_selector_configs` — network selector configurations
- `lora_configs` — LoRA model configurations
- `lora_runs` — LoRA training runs
- `dynamic_engagement` — dynamic engagement rules
- `offer_matrix` — versioned offer catalogs
- `prompt_library` — AI prompts
- `frames` — ML dataframes
- `predictions` — prediction models

## MCP Tools Used

- `entity` — list a collection (collection only); create (`body`); update (`entity_id` + `body`); delete (`entity_id`, no `body`). Writes require `confirm: true`
- `get_record` — read one record by `entity_id` or `name` (read-only)
- `list_entities` — list collections and their schemas
- `count_records` — get record counts
- `explain_entity` — read-only explanation
- `inspect_entity` — evidence-based review
- `get_record` — load one record
- `get_related` — load catalog relationships

## REST Endpoints Used

- `GET /public/v1/entities/collections` — list collections
- `GET /public/v1/entities/{collection}` — list entities
- `POST /public/v1/entities/{collection}` — create entity
- `GET /public/v1/entities/{collection}/{id}` — get entity
- `PUT /public/v1/entities/{collection}/{id}` — update entity
- `DELETE /public/v1/entities/{collection}/{id}` — delete entity

## Related Skills

- `data-import` — for bulk CSV/JSON import
- `ontology-query` — for natural-language data access
- `ontology-manage` — for ontology CRUD

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Reading is not deleting.** Never pass `entity_id` to `entity` unless you mean to delete or update that record.

## Troubleshooting

**Cannot create entity:**
- Check that all required fields are provided
- Verify the collection name is correct
- Ensure the credential has write permissions

**Cannot find entity:**
- Verify the collection name
- Check that the entity ID is correct
- Use `count_records` to see if the collection has any records

**Write operations fail:**
- Ensure `confirm: true` is set for MCP writes
- Verify the credential has write permissions
- Check that the document structure is valid

**Cannot load related records:**
- Use `get_related` to see what relationships exist
- Check that the entity has the necessary fields
- Verify the collection supports relationships