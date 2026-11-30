# Deploy `learn.hanyrabah.com`

The code already rewrites `learn.hanyrabah.com/*` to `/learn/*` internally and 308-redirects `hanyrabah.com/learn/*` to the subdomain. Two manual steps on top:

## 1. Add the domain on Vercel

Project → Settings → Domains → **Add** → `learn.hanyrabah.com`
Vercel will tell you the DNS record to create.

## 2. Add a DNS record at your registrar

Pick one (Vercel's dialog will say which it prefers):

**CNAME (recommended for subdomains):**
```
Name:   learn
Type:   CNAME
Value:  cname.vercel-dns.com
TTL:    3600 (or Auto)
```

**Or A record (if your registrar doesn't allow CNAME on subdomains):**
```
Name:   learn
Type:   A
Value:  76.76.21.21
TTL:    3600
```

Propagation: usually under 5 min, up to 24 h.

## 3. Verify

```bash
dig learn.hanyrabah.com
curl -I https://learn.hanyrabah.com/
curl -I https://hanyrabah.com/learn/   # should 308 to learn subdomain
```

Vercel issues the SSL cert automatically once DNS resolves.

## Rollback

Remove the domain in Vercel → remove the DNS record. The redirect in `next.config.mjs` would then point at a dead host, so also revert the rewrites/redirects block in `next.config.mjs` if you back out.
