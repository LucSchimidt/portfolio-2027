---
title: Ambeer
kind: Pricing SaaS
problem: "Bars and restaurants need each beer price to make sense next to the others, and redoing that math by hand on every menu change takes time."
cover: /work/ambeer.svg
order: 1
draft: true
---

I designed a product built on a simple rule: you pick an anchor beer, set how far each of the others should be from its price, and upload the menu. The system reads the items and suggests the adjustments.

## How it works

- **Price rule:** one anchor beer and the expected gap for each of the others.
- **Menu reading:** the uploaded file becomes a list of items and prices, using the OpenAI SDK.
- **Suggestions:** every price that breaks the rule shows up with a recommended value.

## Architecture

- **Interface:** Nuxt and Vue.
- **Menu reading:** a separate FastAPI service.
- **Database and back end:** Supabase, with row-level security.
- **Data model:** price rules, establishments, menu uploads, extracted items and suggestions.

## Positioning

An ERP for bars has many modules. The choice was not to compete with it: Ambeer is an add-on that does one thing, pricing.
