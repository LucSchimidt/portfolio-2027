---
title: 'Do Pinecone para o pgvector'
description: 'O que conferir antes de levar seus vetores para o PostgreSQL.'
tag: 'Dados'
date: '2026-12-29'
order: 3
draft: true
---

Se a sua aplicação já usa PostgreSQL, guardar os vetores nele elimina um serviço, uma sincronização e uma fonte de inconsistência. Antes de migrar, vale conferir alguns pontos.

## O básico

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

A dimensão precisa ser a mesma do modelo de embeddings, e o índice HNSW do tipo `vector` aceita até 2000 dimensões.

## Use a mesma métrica

Se o índice antigo usava similaridade de cosseno, use o operador `<=>` e a classe `vector_cosine_ops`. Trocar de métrica sem perceber muda a ordem dos resultados.

## Cuidado com os filtros

Em índices aproximados, o filtro por cliente ou categoria é aplicado durante a varredura do índice, e a consulta pode devolver menos resultados que o pedido. Versões recentes do pgvector (0.8 em diante) têm varredura iterativa para isso. Índices parciais também ajudam.

## Compare antes de desligar

Rode as mesmas perguntas nos dois bancos e compare os resultados. Só desligue o antigo quando a diferença estiver explicada.

Um bônus de estar no PostgreSQL: a busca textual fica na mesma tabela, o que facilita montar uma busca híbrida.
