---
title: Realty AI
kind: Real estate SaaS · 2025
problem: "Real estate agents spend time turning every listing into an Instagram post: copying the data, writing the copy and laying out the slides."
cover: /work/realty-ai.svg
order: 2
draft: true
---

I worked on a platform that starts from a Zillow listing link and builds an Instagram carousel, ready to tweak and export.

## From link to carousel

- **Import:** property data comes from Zillow, through RapidAPI.
- **Copy:** OpenAI suggests the content and headlines for each slide.
- **Assembly:** the information goes into reusable visual templates.
- **Editing:** the user adjusts slides and aspect ratios, saves a draft and exports.

## Architecture

- **Interface:** Next.js, TypeScript, Tailwind CSS and shadcn/ui.
- **Editor:** Konva for canvas elements, Embla for the carousel and Zustand for slide state.
- **Back end:** NestJS, integrated with OpenAI.
- **Accounts and payments:** Google sign-in (NextAuth) and Stripe subscriptions.
- **Cloud:** Google Cloud Run.

## More than a generator

The goal was a complete SaaS product: data intake, content generation, visual editor and subscription in one place, with no external design tool needed.
