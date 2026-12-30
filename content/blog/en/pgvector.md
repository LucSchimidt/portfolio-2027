---
title: 'From Pinecone to pgvector'
description: 'What to check before moving your vectors into PostgreSQL.'
tag: 'Data'
date: '2026-12-29'
order: 3
draft: true
---

If your application already runs on PostgreSQL, keeping vectors there removes one service, one synchronisation job and one source of inconsistency. A few things are worth checking first.

## The basics

```sql
create extension if not exists vector;

create table chunks (
  id bigserial primary key,
  tenant_id uuid not null,
  content text not null,
  embedding vector(1536) not null
);

create index on chunks using hnsw (embedding vector_cosine_ops);
```

The dimension must match your embedding model, and an HNSW index on the `vector` type supports up to 2000 dimensions.

## Keep the same metric

If the old index used cosine similarity, use the `<=>` operator and the `vector_cosine_ops` class. Changing the metric by accident changes the order of results.

## Watch your filters

With approximate indexes, a filter by customer or category is applied while the index is scanned, so a query can return fewer rows than you asked for. Recent pgvector versions (0.8 onwards) offer iterative scans for this. Partial indexes help too.

## Compare before switching off

Run the same questions against both databases and compare. Retire the old one only when every difference is explained.

A bonus of being in PostgreSQL: full-text search lives in the same table, which makes hybrid search easier to build.
