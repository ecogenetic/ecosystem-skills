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

This imports the file into the collection. The file can be CSV or JSON.

## Query Documents

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"filter": {"field": "value"}, "limit": 10}' \
  $BASE/public/v1/data-management/databases/my_database/collections/my_collection/documents/query
```

## Insert a Document

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"field": "value"}' \
  $BASE/public/v1/data-management/databases/my_database/collections/my_collection/documents
```

## Update a Document

```bash
curl -X POST \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"_id": "document_id", "field": "new_value"}' \
  $BASE/public/v1/data-management/databases/my_database/collections/my_collection/documents/update
```

## Delete a Document

```bash
curl -X DELETE \
  -H "X-API-Key: $KEY" \
  -H "Content-Type: application/json" \
  -d '{"_id": "document_id"}' \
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