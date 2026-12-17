# Projects brief

The source for M4: every project's text on the home page, `/projects` and its own page comes from here. Daniel writes or confirms each field; nothing ships while a field still reads `[TODO]`. Write in English or Spanish; both versions are produced from this file.

## Status

One status per project. It answers: _can I use this, and is it still moving?_

| Status     | Rule                                                    |
| ---------- | ------------------------------------------------------- |
| `building` | Being built; its intended users can't use it yet        |
| `live`     | Real users can use it now, and it has a public link     |
| `paused`   | Not being worked on now; you plan to return             |
| `archived` | Finished or stopped; kept as a record of what you built |

Update a project's status the same day it changes.

## Fields

- **One-liner**: the text on the home card and the `/projects` row. One sentence, what it is and for whom.
- **Status**: see above.
- **Stack**: the main technologies.
- **Links**: only presentable ones (a repo with a README, a demo a visitor can see).
- **Problem**, **What I built / am building**, **What I'm learning**: the page sections.
- **Page**: `now` or `later`. A project gets a page only when its sections have real content.

---

## CoCapital

| Field     | Draft                                                                                     | Source              |
| --------- | ----------------------------------------------------------------------------------------- | ------------------- |
| One-liner | A shared-capital tracker for business partners. It started with two friends and S/ 1,000. | prototype copy      |
| Status    | `live`: the two partners use it today                                                     | Daniel, 2026-10-01  |
| Stack     | Next.js (App Router) · Clerk · Neon Postgres · Drizzle · Tailwind + shadcn/ui             | cocapital/README.md |
| Links     | repo github.com/dguzt/cocapital · demo cocapital-five.vercel.app (sign-up required)       | Daniel              |
| Page      | `now` (most sections already exist)                                                       |                     |

**Problem** (confirmed by Daniel: notebooks and WhatsApp, never a spreadsheet)

> Two friends in Lima pooled S/ 1,000 to resell goods and lend money to clients. They tracked every movement in notebooks and WhatsApp, because spreadsheets are painful on a phone. Nobody could say how much capital they had, where it was, or which activity paid off.

Source: cocapital/specs/product/vision.md.

**What I built**

> A phone-first shared log: partners record a movement in seconds and see the shared capital, and where it sits (cash, inventory, lent), update instantly. Loans carry interest and an auto-generated payment schedule. Every correction needs the other partner's approval, so both can trust the numbers.

Source: prototype copy + cocapital/README.md (MVP: onboarding, movements and capital, lending, trust and corrections).

**What I'm learning** (draft from Daniel's own words; confirm or rewrite)

> I built it formally: architecture views, a decision log, a module per part of the system. Somewhere along the way I stopped reading my own specs. The one decision about the business, single-entry movements, took one line, and the AI agent filled in the accounting model on its own. Accounting solved this centuries ago: selling isn't the same as getting paid. Now I review the domain model as closely as the code, because the domain doesn't show up in the diff.
>
> Real use taught the rest. The partners chose that every correction needs both of them, and asked for ways to cancel and edit loans that I hadn't planned for.

Source: Daniel (session notes and the CoCapital LinkedIn post), WhatsApp feedback from July 2026. No external link yet: the LinkedIn post was never published. The full story can become the first post in M5.
