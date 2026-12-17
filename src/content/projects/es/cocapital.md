---
title: CoCapital
summary: Una app de capital compartido para socios de negocio. Empezó con dos amigos y S/ 1,000.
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

## el problema

Dos amigos en Lima juntaron S/ 1,000 para revender mercadería y prestar dinero a clientes. Anotaban cada movimiento en cuadernos y en WhatsApp, porque las hojas de cálculo son incómodas en el celular. Nadie sabía cuánto capital tenían, dónde estaba, ni qué actividad les dejaba más.

## lo que construí

Un registro compartido pensado para el celular: los socios anotan un movimiento en segundos y ven al instante el capital compartido y dónde está (efectivo, inventario, prestado). Los préstamos tienen interés y un cronograma de pagos generado automáticamente. Toda corrección necesita la aprobación del otro socio, para que ambos confíen en los números.

![Página de inicio de CoCapital: el capital total dividido en efectivo, inventario y prestado](../images/cocapital-landing.png)

## lo que estoy aprendiendo

Lo construí de manera formal: vistas de arquitectura, un registro de decisiones, un módulo por cada parte del sistema. En algún momento dejé de leer mis propias specs. La única decisión sobre el negocio, movimientos de entrada única, ocupó una línea, y el agente de IA completó el modelo contable por su cuenta. La contabilidad resolvió esto hace siglos: vender no es lo mismo que cobrar. Ahora reviso el modelo del dominio con el mismo cuidado que el código, porque el dominio no aparece en el diff.

El uso real enseñó el resto. Los socios eligieron que toda corrección necesite a ambos, y pidieron formas de anular y editar préstamos que yo no había planeado.
