---
title: Audit trails that regulators accept
topic: fintech
seniority: senior
tags: [compliance, auditing]
order: 3
updated: 2026-11-30
references:
  - MDN - IntersectionObserver | https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API | MDN
  - OWASP - Logging Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html | OWASP
---

The regulator question: "prove this user saw the risk disclosure before signing."

The frontend is UX. The audit trail lives server-side. Your job is to make the UI impossible to game and to send clean events.

## Three things

**Server-rendered disclosure** with a server-generated hash of the exact content version shown. Client cannot bypass or edit it.

**Explicit consent event** POSTed to the backend with:
- User id
- Timestamp
- Content hash
- Client IP
- User agent

Backend writes to an append-only audit log, not the main DB. No updates, no deletes.

**The "I agree" button stays disabled** until the disclosure is actually scrolled through. Use `IntersectionObserver` on a sentinel at the bottom of the content. Flip the button on, record the scroll event too.

```tsx
const ref = useRef(null);
const [canAgree, setCanAgree] = useState(false);

useEffect(() => {
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      setCanAgree(true);
      recordScrollEvent();
    }
  });
  if (ref.current) io.observe(ref.current);
  return () => io.disconnect();
}, []);
```

## Say this in an interview

"Frontend is UX, the audit trail lives server-side. My role is to make the UI impossible to game and to send clean, timestamped events the backend can hash and append. The regulator reads the server log, not the client console."
