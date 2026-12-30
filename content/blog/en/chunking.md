---
title: 'Chunking: the dull decision that shapes every RAG answer'
description: 'How text is cut decides what the search can find.'
tag: 'AI'
date: '2026-12-29'
order: 1
draft: true
---

When a RAG assistant answers badly, the model is usually the first suspect. Often the problem comes earlier: the right passage never reached it. And what counts as a "passage" is decided by chunking.

## What chunking does

Before any search, each document is split into pieces. Each piece becomes a vector, and that vector is what gets compared with the question. A piece that mixes three subjects represents none of them well. A piece that is too small loses the context that gave the sentence its meaning.

## Three common strategies

- **Fixed size:** simple and predictable, but it cuts sentences and tables in half.
- **Structural:** follows headings, paragraphs and lists. Usually a good starting point for documentation.
- **Semantic:** groups sentences about the same subject. It costs more to process.

A minimal heading-based splitter:

```python
def split_by_heading(markdown: str) -> list[str]:
    chunks, current = [], []
    for line in markdown.splitlines():
        if line.startswith("## ") and current:
            chunks.append("\n".join(current))
            current = []
        current.append(line)
    if current:
        chunks.append("\n".join(current))
    return chunks
```

## Keep the context attached

A paragraph starting with "In this case, the deadline is 30 days" is useless on its own. Adding the document and section titles to the embedded text helps the search know which "case" it is.

## Knowing whether it got better

Write a list of real questions, each with the passage that should be found. After every change to the splitting, measure how often that passage shows up among the top results. Without this, tuning chunks is just opinion.

Hybrid search and reranking come afterwards, but neither can recover information that was cut in half.
