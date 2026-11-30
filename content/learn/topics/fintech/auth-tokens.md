---
title: Auth tokens in the browser
topic: fintech
seniority: senior
tags: [security, auth]
order: 2
updated: 2026-11-30
references:
  - OWASP - JWT Security Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html | OWASP
  - OWASP - HTTP Security Headers | https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html | OWASP
---

Tokens are the first thing attackers go for and the thing most tutorials get wrong. Here is the pattern that holds up.

## What NOT to do

**localStorage.** Any XSS owns the session. Even one compromised third-party script and the session is gone.

## What to do

**httpOnly, Secure, SameSite=Strict cookies** for the refresh token. JS cannot touch them. CSRF is mitigated by SameSite.

**Short-lived access token** (5 to 15 minutes) delivered in-memory to the client. Refresh via a silent request to the auth endpoint.

**CSP header** (`Content-Security-Policy`) with strict `script-src`. Kills injected scripts even when XSS lands.

**Server-side revocation list** or very short token TTL so logout actually logs out. A stateless JWT with a 24h TTL and no revocation is not "secure" after someone leaks it.

**MFA or step-up auth** on sensitive actions: transfers, settings changes, adding a payment method.

## In interviews

"Not localStorage. httpOnly cookies for the refresh token, short-lived access token in memory, CSP to contain XSS, and step-up auth on the paths that move money."

That sequence covers the four real attack surfaces: XSS, CSRF, token theft, and session fixation.
