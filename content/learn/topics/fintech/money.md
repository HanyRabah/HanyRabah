---
title: Handling money in JavaScript
topic: fintech
seniority: mid
tags: [money, numbers, correctness]
order: 1
updated: 2026-11-30
references:
  - Dinero.js docs | https://v2.dinerojs.com/docs/core-concepts/why-dinero | Official
  - IEEE 754 - floating point pitfalls | https://0.30000000000000004.com/ | Reference
---

JS `Number` is IEEE 754 double-precision float. `0.1 + 0.2 === 0.30000000000000004`. Over millions of transactions, rounding errors compound and auditors notice.

Fintech interviews probe this because it is the first thing frontend engineers get wrong at scale.

## The options

**Store amounts as integer minor units.** Cents, piastres, satoshis. `$12.34` is `1234`. Do all math in integers. Format for display at the edge.

**BigInt** for very large amounts, cryptocurrencies, or when precision beyond 2^53-1 matters.

**A library** for complex arithmetic (interest, FX, tax): `Dinero.js` or `decimal.js`.

**For display only:** `Intl.NumberFormat` with the right locale and currency code.

```js
new Intl.NumberFormat('en-EG', { style: 'currency', currency: 'EGP' }).format(1234 / 100);
// "EGP 12.34"
```

## The non-negotiable rule

Never compute final amounts client-side. Server is the source of truth. Client only displays and validates.

If the client can change the amount, you have a bug waiting for an auditor to find.

## In interviews

Say the words: "IEEE 754 double-precision floats are not safe for money. I store minor units as integers, do math in integers, and format at the display layer. For complex arithmetic I reach for Dinero.js."
