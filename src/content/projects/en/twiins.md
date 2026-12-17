---
title: Twiins
summary: Two Claudes, one Mac. Keep your work and personal Claude accounts open side by side.
status: live
order: 1
page: true
stack: [Rust, Tauri, Swift, Astro]
links:
  - label: website
    href: https://twiins.danielguzman.io
  - label: repo
    href: https://github.com/dguzt/twiins
cover:
  src: ../images/twiins-hero.png
  alt: 'Two Claude apps side by side on a Mac: Claude and Claude Personal.'
---

## the problem

Plenty of people have two Claude accounts: one for work, one personal. The Claude desktop app holds one account at a time, so switching means signing out and back in, and the other account's chats and sessions stay out of reach until you do.

## what i built

A free, open-source Mac app that opens a second Claude, signed in to another account, next to the original. Twiins finds the accounts already on the Mac. Each extra one opens from a local copy with its own chats, sessions and settings, and gets its own letter on the Claude icon, so the Dock and Cmd-Tab tell them apart.

It stays out of the way: your installed Claude doesn't change, you sign in inside Claude as always, and Twiins never deletes an account's folders. It works with Claude Code too: `claude` opens the original account and `claude-<name>` an extra one.

![The Twiins window with two Claude accounts, Work in the original Claude and Personal, both open](../images/twiins-accounts.png)

Not affiliated with Anthropic.
