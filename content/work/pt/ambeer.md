---
title: Ambeer
kind: SaaS de precificação
problem: "Bares e restaurantes precisam manter o preço de cada cerveja coerente com o das outras, e refazer essa conta à mão a cada mudança no cardápio dá trabalho."
cover: /work/ambeer.svg
order: 1
draft: true
---

Desenhei um produto que parte de uma regra simples: você escolhe uma cerveja âncora, define a diferença de preço das demais em relação a ela e envia o cardápio. O sistema lê os itens e sugere os ajustes.

## Como funciona

- **Regra de preço:** uma cerveja âncora e a diferença esperada para cada uma das outras.
- **Leitura do cardápio:** o arquivo enviado vira uma lista de itens e preços, com o SDK da OpenAI.
- **Sugestões:** cada preço fora da regra aparece com o valor recomendado.

## Arquitetura

- **Interface:** Nuxt e Vue.
- **Leitura de cardápios:** serviço separado em FastAPI.
- **Banco e back-end:** Supabase, com regras de acesso por linha (RLS).
- **Modelagem:** regras de preço, estabelecimentos, envios de cardápio, itens lidos e sugestões.

## Posicionamento

Um ERP para bares tem muitos módulos. A escolha foi não competir com ele: o Ambeer é um complemento que faz uma coisa, a precificação.
