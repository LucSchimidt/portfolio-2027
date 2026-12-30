---
title: Realty AI
kind: SaaS imobiliário · 2025
problem: "Corretores gastam tempo transformando cada anúncio de imóvel em uma publicação para o Instagram: copiar os dados, escrever os textos e montar os slides."
cover: /work/realty-ai.svg
order: 2
draft: true
---

Trabalhei em uma plataforma que parte do link de um anúncio no Zillow e monta um carrossel para o Instagram, pronto para ajustar e exportar.

## Do link ao carrossel

- **Importação:** os dados do imóvel vêm do Zillow, via RapidAPI.
- **Texto:** a OpenAI sugere o conteúdo e as chamadas de cada slide.
- **Montagem:** as informações entram em modelos visuais reutilizáveis.
- **Edição:** a pessoa ajusta os slides e as proporções, salva o rascunho e exporta.

## Arquitetura

- **Interface:** Next.js, TypeScript, Tailwind CSS e shadcn/ui.
- **Editor:** Konva para manipular os elementos, Embla para o carrossel e Zustand para o estado dos slides.
- **Back-end:** NestJS, com integração à OpenAI.
- **Conta e pagamento:** login com Google (NextAuth) e assinaturas no Stripe.
- **Nuvem:** Google Cloud Run.

## Mais que um gerador

A ideia era um produto SaaS completo: coleta de dados, geração de conteúdo, editor visual e assinatura no mesmo lugar, sem depender de ferramentas externas de design.
