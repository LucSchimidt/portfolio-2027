---
title: 'Três ambientes no Cloud Run sem drama'
description: 'Desenvolvimento, homologação e produção, e o que deve mudar entre eles.'
tag: 'Nuvem'
date: '2026-12-29'
order: 2
draft: true
---

Ter desenvolvimento, homologação e produção é o que permite errar sem que o cliente veja. A parte difícil não é criar três serviços, é impedir que eles se tornem três sistemas diferentes.

## O que deve ser igual

A imagem. Construa uma vez e promova a mesma imagem de um ambiente para o outro. Se produção recebe um build novo, você está publicando algo que ninguém testou.

## O que deve mudar

- **Variáveis de ambiente:** endereços de banco, de APIs e nível de log.
- **Segredos:** no Secret Manager, nunca na imagem nem no repositório.
- **Escala:** produção pode manter uma instância mínima para evitar partida a frio. Os outros ambientes podem ir a zero.
- **Permissões:** uma conta de serviço por ambiente, só com o que aquele ambiente precisa.

## Separar por projeto

Usar um projeto do Google Cloud para cada ambiente isola permissões, cotas e custos. Um comando errado em desenvolvimento não alcança o banco de produção.

## Publicar sem susto

O Cloud Run guarda revisões. Dá para publicar uma revisão sem tráfego, testar pela URL com tag e só então mudar o tráfego:

```bash
gcloud run deploy api --image "$IMAGE" --no-traffic --tag candidate
gcloud run services update-traffic api --to-tags candidate=100
```

Se algo der errado, voltar é apontar o tráfego para a revisão anterior. Só lembre que o banco de dados não volta junto: migrações precisam funcionar com a versão nova e com a anterior.
