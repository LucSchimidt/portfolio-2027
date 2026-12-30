---
title: Web Monitoring
kind: Monitoramento e nuvem
problem: "Quando um site ou serviço sai do ar, quem cuida dele precisa saber antes do cliente. Conferir isso à mão não funciona."
cover: /work/web-monitoring.svg
order: 3
draft: true
---

Desenvolvi a API de uma plataforma que acompanha a disponibilidade de sites e serviços, usando as verificações nativas do Google Cloud.

## Como funciona

- **Cadastro:** a API gerencia o que precisa ser monitorado.
- **Verificação:** o Google Cloud Uptime Checks testa a disponibilidade de cada serviço.
- **Acompanhamento:** a aplicação consulta o estado dos serviços monitorados pela própria API.

## Arquitetura

- **API REST:** NestJS e TypeScript, organizada em módulos e serviços.
- **Dados:** PostgreSQL no Supabase, com TypeORM.
- **Monitoramento:** Google Cloud Uptime Checks.
- **Execução:** Google Cloud Run.

## Infraestrutura

Também cuidei do caminho até a produção: ambientes de desenvolvimento, homologação e produção, processo de publicação e versionamento, configuração de DNS e a documentação para migrar a infraestrutura.
