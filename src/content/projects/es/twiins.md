---
title: Twiins
summary: Dos Claudes, un Mac. Tu cuenta de Claude del trabajo y la personal, abiertas lado a lado.
status: live
order: 1
page: true
stack: [Rust, Tauri, Swift, Astro]
links:
  - label: sitio web
    href: https://twiins.danielguzman.io
  - label: repo
    href: https://github.com/dguzt/twiins
cover:
  src: ../images/twiins-hero.png
  alt: 'Dos apps de Claude lado a lado en un Mac: Claude y Claude Personal.'
---

## el problema

Mucha gente tiene dos cuentas de Claude: una del trabajo y otra personal. La app de escritorio de Claude maneja una cuenta a la vez, así que cambiar de cuenta significa cerrar sesión y volver a entrar, y los chats y sesiones de la otra cuenta quedan fuera de alcance mientras tanto.

## lo que construí

Una app para Mac, gratis y de código abierto, que abre un segundo Claude, con otra cuenta, al lado del original. Twiins encuentra las cuentas que ya están en el Mac. Cada cuenta extra se abre desde una copia local con sus propios chats, sesiones y ajustes, y lleva su propia letra en el ícono de Claude, para distinguirlas en el Dock y en Cmd-Tab.

No se mete donde no debe: tu Claude instalado no cambia, inicias sesión dentro de Claude como siempre, y Twiins nunca borra las carpetas de una cuenta. También funciona con Claude Code: `claude` abre la cuenta original y `claude-<nombre>` una extra.

![La ventana de Twiins con dos cuentas de Claude abiertas: Work en el Claude original y Personal](../images/twiins-accounts.png)

Sin relación con Anthropic.
