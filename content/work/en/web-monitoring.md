---
title: Web Monitoring
kind: Monitoring and cloud
problem: "When a site or service goes down, whoever runs it needs to know before the customer does. Checking by hand does not work."
cover: /work/web-monitoring.svg
order: 3
draft: true
---

I built the API of a platform that tracks the availability of websites and services, using Google Cloud's native checks.

## How it works

- **Setup:** the API manages what has to be monitored.
- **Checking:** Google Cloud Uptime Checks tests the availability of each service.
- **Tracking:** the application reads the status of monitored services through the same API.

## Architecture

- **REST API:** NestJS and TypeScript, organised in modules and services.
- **Data:** PostgreSQL on Supabase, with TypeORM.
- **Monitoring:** Google Cloud Uptime Checks.
- **Runtime:** Google Cloud Run.

## Infrastructure

I also looked after the road to production: development, staging and production environments, release and versioning process, DNS configuration and the documentation for migrating the infrastructure.
