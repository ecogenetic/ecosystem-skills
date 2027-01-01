---
name: data-import
description: "When the user wants to import CSV or JSON data into MongoDB collections, create databases, collections, or indexes: bulk data import and schema management. For CRUD on individual entities, see entity-crud. For querying data via ontology, see ontology-query. Also /ecosystem:data-import."
argument-hint: "[file path] [database] [collection]"
---

# Data Import

Import CSV or JSON data into MongoDB collections, create databases, collections, and indexes. This skill handles bulk data import and schema management.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Databases

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/data-management/databases
```

This returns all MongoDB databases with their stats.

## Create a Database

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "my_database"}' \
  $BASE/public/v1/data-management/databases
```

## List Collections in a Database

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/data-management/databases/my_database/collections
```

## Create a Collection

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "my_collection"}' \
  $BASE/public/v1/data-management/databases/my_database/collections
```

## List Collection Fields

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/data-management/databases/my_database/collections/my_collection/fields
```

## List Collection Indexes

```bash
curl -H "X-API-Key: $KEY" \
  $BASE/public/v1/data-management/databases/my_database/collections/my_collection/indexes
```

## Create a Collection Index

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"keys": {"field_name": 1}, "name": "my_index"}' \
  $BASE/public/v1/data-management/databases/my_database/collections/my_collection/indexes
```

## Import CSV or JSON

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@data.csv" \
  $BASE/public/v1/data-management/databases/my_database/collections/my_collection/import
```

This imports the file into the collection. The file can be CSV or JSON. Optional form fields: `file_type` (default `json`; send `csv` for CSV files), `has_header` (default true), `duplicate_mode` (default `insert`) and `duplicate_keys`.

Query takes `q` (the filter as a JSON string), `skip` and `limit` (limit capped at 1000), not `filter`. Insert takes `{"document": {...}}`. Update takes `document_id` and `document`. Delete takes `key` (default `_id`) and `value`.

## Query Documents

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"q": "{\"field\": \"value\"}", "skip": 0, "limit": 10}' \
  $BASE/public/v1/data-management/databases/my_database/collections/my_collection/documents/query
```

## Insert a Document

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"document": {"field": "value"}}' \
  $BASE/public/v1/data-management/databases/my_database/collections/my_collection/documents
```

## Update a Document

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"document_id": "document_id", "document": {"field": "new_value"}}' \
  $BASE/public/v1/data-management/databases/my_database/collections/my_collection/documents/update
```

## Delete a Document

Deleting cannot be undone through this API. Show the document first (query by its `_id`) and get the user's explicit yes before deleting.

```bash
curl -X DELETE \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"key": "_id", "value": "document_id"}' \
  $BASE/public/v1/data-management/databases/my_database/collections/my_collection/documents
```

## REST Endpoints Used

- `GET /public/v1/data-management/databases` — list databases
- `POST /public/v1/data-management/databases` — create database
- `GET /public/v1/data-management/databases/{db}/collections` — list collections
- `POST /public/v1/data-management/databases/{db}/collections` — create collection
- `GET /public/v1/data-management/databases/{db}/collections/{col}/fields` — list fields
- `GET /public/v1/data-management/databases/{db}/collections/{col}/indexes` — list indexes
- `POST /public/v1/data-management/databases/{db}/collections/{col}/indexes` — create index
- `POST /public/v1/data-management/databases/{db}/collections/{col}/import` — import CSV/JSON
- `POST /public/v1/data-management/databases/{db}/collections/{col}/documents/query` — query documents
- `POST /public/v1/data-management/databases/{db}/collections/{col}/documents` — insert document
- `POST /public/v1/data-management/databases/{db}/collections/{col}/documents/update` — update document
- `DELETE /public/v1/data-management/databases/{db}/collections/{col}/documents` — delete document

## Related Skills

- `entity-crud` — for CRUD on individual entities
- `ontology-query` — for natural-language data access
- `enrichment` — for enriching customer data

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Imports can overwrite.** Check `duplicate_mode` before importing into a collection that already has data.

## Troubleshooting

**Import fails:**
- Verify the file format is CSV or JSON
- Check that the database and collection exist
- Ensure the credential has write permissions

**Cannot create database:**
- Verify the database name is valid
- Check that the database doesn't already exist
- Ensure the credential has admin permissions

**Query returns no results:**
- Verify the filter is correct
- Check that the collection has documents
- Ensure the credential has read permissions