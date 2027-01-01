---
name: ontology-query
description: "When the user wants to answer business questions in natural language grounded in ontology mappings: natural-language data access via ontology. For ontology CRUD, see ontology-manage. For mapping ontology to data fields, see ontology-mappings. Also /ecosystem:ontology-query."
argument-hint: "[question] [ontology id]"
---

# Ontology Query

Answer business questions in natural language grounded in ontology mappings. This skill uses the ontology to understand the question and query the data.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## Generate Ontology Query

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "generate_ontology_query",
    "arguments": {
      "question": "How many customers have active credit cards?",
      "ontology_id": "ontology_id"
    }
  }
}
```

This generates a read-only Mongo aggregation pipeline or Trino SQL query grounded in accepted field mappings. It does not execute the query.

### Via REST

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"question": "How many customers have active credit cards?"}' \
  $BASE/public/v1/ontology/ontology_id/resolve-question
```

## Query Data via Ontology

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "query_data_via_ontology",
    "arguments": {
      "question": "How many customers have active credit cards?",
      "ontology_id": "ontology_id",
      "mode": "auto"
    }
  }
}
```

Modes:
- `auto` (default) — Workbench LLM plans the query
- `filter` — generate a filter query
- `aggregate` — generate an aggregation pipeline

This resolves a natural-language question via an enabled ontology mapping and returns sample rows.

## Resolve a Business Term

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "resolve_ontology_term",
    "arguments": {
      "ontology_id": "ontology_id",
      "term": "customer"
    }
  }
}
```

This resolves a business term to ontology properties and mapped fields.

### Via REST

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"term": "customer"}' \
  $BASE/public/v1/ontology/ontology_id/resolve-term
```

## Browse Semantics

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "browse_semantics",
    "arguments": {
      "ontology_id": "ontology_id",
      "query": "customer",
      "kind": "all"
    }
  }
}
```

This performs active-access browse across Terms, Mappings, Relations, and Constraints (max 6). `query` is required; `kind` defaults to `all`.

## Resolve Semantics

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "resolve_semantics",
    "arguments": {
      "ontology_id": "ontology_id",
      "mentions": ["customer", "credit card"]
    }
  }
}
```

This performs context-disambiguated resolve of up to 5 mentions to mappings, constraints, and evidence.

## Get Ontology Session Manifest

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "get_ontology_session_manifest",
    "arguments": {
      "ontology_id": "ontology_id"
    }
  }
}
```

This returns a compact ontology session manifest with counts and active constraint severities.

## REST Endpoints Used

- `POST /public/v1/ontology/{id}/resolve-term` — resolve business term
- `POST /public/v1/ontology/{id}/resolve-question` — resolve NL question to filters
- `POST /public/v1/ontology/{id}/browse-semantics` — browse semantics
- `POST /public/v1/ontology/{id}/resolve-semantics` — resolve semantics
- `GET /public/v1/ontology/{id}/session-manifest` — session manifest

## MCP Tools Used

- `generate_ontology_query` — generate query plan
- `query_data_via_ontology` — execute query and return sample rows
- `resolve_ontology_term` — resolve business term
- `browse_semantics` — browse terms, mappings, relations, constraints
- `resolve_semantics` — disambiguate mentions
- `get_ontology_session_manifest` — session manifest

## Related Skills

- `ontology-manage` — for ontology CRUD
- `ontology-mappings` — for mapping ontology to data fields
- `entity-crud` — for CRUD on entities

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.

## Troubleshooting

**Query doesn't understand the question:**
- Verify the ontology has mappings for the terms in the question
- Check that the mappings are in "Accepted" state
- Try rephrasing the question with simpler terms

**Query returns no results:**
- Verify the data exists in the target database/collection
- Check that the mappings point to the correct fields
- Ensure the credential has read permissions

**Cannot resolve terms:**
- Verify the term exists in the ontology
- Check that the ontology has the necessary classes
- Ensure the credential has read permissions