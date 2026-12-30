---
title: 'Three environments on Cloud Run without the drama'
description: 'Development, staging and production, and what should differ between them.'
tag: 'Cloud'
date: '2026-12-29'
order: 2
draft: true
---

Development, staging and production let you make mistakes where customers cannot see them. The hard part is not creating three services, it is stopping them from becoming three different systems.

## What should be identical

The image. Build once and promote the same image from one environment to the next. If production gets a fresh build, you are shipping something nobody tested.

## What should differ

- **Environment variables:** database and API addresses, log level.
- **Secrets:** in Secret Manager, never in the image or the repository.
- **Scaling:** production can keep a minimum instance to avoid cold starts. The others can scale to zero.
- **Permissions:** one service account per environment, with only what that environment needs.

## Split by project

One Google Cloud project per environment isolates permissions, quotas and costs. A wrong command in development cannot reach the production database.

## Releasing calmly

Cloud Run keeps revisions. You can deploy one with no traffic, test it through its tagged URL and only then move traffic over:

```bash
gcloud run deploy api --image "$IMAGE" --no-traffic --tag candidate
gcloud run services update-traffic api --to-tags candidate=100
```

If something breaks, rolling back means pointing traffic at the previous revision. Remember that the database does not roll back with it: migrations must work with both the new and the previous version.
