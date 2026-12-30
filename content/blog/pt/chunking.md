---
title: 'Chunking: a decisão sem graça que define cada resposta de um RAG'
description: 'O jeito de cortar o texto decide o que a busca consegue achar.'
tag: 'IA'
date: '2026-12-29'
order: 1
draft: true
---

Quando um assistente baseado em RAG responde mal, a primeira suspeita costuma ser o modelo. Muitas vezes o problema está antes: o trecho certo nunca chegou até ele. E quem decide o que é um "trecho" é o chunking.

## O que o chunking faz

Antes da busca, cada documento é dividido em pedaços. Cada pedaço vira um vetor, e é esse vetor que será comparado com a pergunta. Se o pedaço mistura três assuntos, o vetor não representa bem nenhum deles. Se é pequeno demais, perde o contexto que dava sentido à frase.

## Três estratégias comuns

- **Tamanho fixo:** simples e previsível, mas corta frases e tabelas no meio.
- **Por estrutura:** respeita títulos, parágrafos e listas. Costuma ser um bom ponto de partida para documentação.
- **Semântica:** junta frases que tratam do mesmo assunto. Custa mais para processar.

Um exemplo mínimo de divisão por títulos:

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

## Guarde o contexto junto

Um parágrafo que começa com "Nesse caso, o prazo é de 30 dias" é inútil sozinho. Incluir o título do documento e da seção no texto que vai para o vetor ajuda a busca a saber de que "caso" se trata.

## Como saber se melhorou

Monte uma lista de perguntas reais com o trecho que deveria ser encontrado para cada uma. A cada mudança na divisão, meça quantas vezes o trecho certo aparece entre os primeiros resultados. Sem isso, ajustar chunking vira opinião.

Depois dele ainda vêm a busca híbrida e o reranking, mas nenhum dos dois recupera uma informação que foi cortada ao meio.
