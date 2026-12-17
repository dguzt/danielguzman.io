---
title: CoCapital
summary: A shared-capital tracker for business partners. It started with two friends and S/ 1,000.
status: live
order: 2
page: true
stack: [Next.js, Clerk, Neon Postgres, Drizzle, Tailwind, shadcn/ui]
links:
  - label: repo
    href: https://github.com/dguzt/cocapital
  - label: demo
    href: https://cocapital-five.vercel.app/
---

## the problem

Two friends in Lima pooled S/ 1,000 to resell goods and lend money to clients. They tracked every movement in notebooks and WhatsApp, because spreadsheets are painful on a phone. Nobody could say how much capital they had, where it was, or which activity paid off.

## what i built

A phone-first shared log: partners record a movement in seconds and see the shared capital, and where it sits (cash, inventory, lent), update instantly. Loans carry interest and an auto-generated payment schedule. Every correction needs the other partner's approval, so both can trust the numbers.

![CoCapital's landing page: total capital split into cash, inventory and lent](../images/cocapital-landing.png)

## what i'm learning

I built it formally: architecture views, a decision log, a module per part of the system. Somewhere along the way I stopped reading my own specs. The one decision about the business, single-entry movements, took one line, and the AI agent filled in the accounting model on its own. Accounting solved this centuries ago: selling isn't the same as getting paid. Now I review the domain model as closely as the code, because the domain doesn't show up in the diff.

Real use taught the rest. The partners chose that every correction needs both of them, and asked for ways to cancel and edit loans that I hadn't planned for.
