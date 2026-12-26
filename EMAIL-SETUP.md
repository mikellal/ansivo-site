# hello@ansivo.pro — free sending/receiving setup (prepared 2026-12-17)

## Current DNS (verified 2026-12-17 ~22:14 EET via Cloudflare DoH)
- NS: ns1.host-in.net / ns2.host-in.net (IT PLUS) — DNS stays at IT PLUS, no nameserver move.
- A @ → 185.199.108.153 / 109.153 / 110.153 / 111.153 (GitHub Pages) — DO NOT TOUCH.
- CNAME www → mikellal.github.io — DO NOT TOUCH.
- MX: none. TXT/SPF: none. DMARC: none. Clean slate for email.

## Chosen free route (no new payment)
- **Receiving:** ImprovMX free plan (1 domain, 25 aliases, 500 forwards/day, no SMTP on free).
  Alias `hello@ansivo.pro` → forwards to `mikellaly1520@gmail.com` (monitored inbox).
- **Sending:** existing Bulko account (479 free credits left at last check 2026-12-17 20:47 EET;
  no top-up). Add `ansivo.pro` as a sending domain; send as `Ansivo <hello@ansivo.pro>`,
  Reply-To `hello@ansivo.pro`. Replies land in Gmail via ImprovMX.
- **Not Gmail "Send as":** Google removes third-party Send-as in January 2027 — do not build on it.
- **Not Zoho free mailbox (fallback only):** real mailbox, 5 users/5GB, but webmail/app only
  (no IMAP/POP, no auto-forward for new free users), select data centers only (Egypt signup
  availability unverified), replies would sit outside the monitored Gmail.

## DNS records to add at IT PLUS (Domains → ansivo.pro → DNS management, TTL 3600)
| Type | Host | Value | Priority |
|---|---|---|---|
| MX | @ | mx1.improvmx.com | 10 |
| MX | @ | mx2.improvmx.com | 20 |
| TXT | @ | v=spf1 include:spf.improvmx.com ~all | — |
| TXT | bk1._domainkey | v=DKIM1; k=rsa; p=… (exact key generated in Bulko → Sending domains → ansivo.pro) | — |
| CNAME | bnc | (exact target shown in Bulko dashboard) | — |
| TXT | _dmarc | v=DMARC1; p=none; rua=mailto:hello@ansivo.pro | — |

Notes:
- Exactly ONE SPF TXT at @. Bulko needs no SPF include (bnc return-path CNAME aligns SPF).
- DKIM key + bnc target do not exist until the domain is added in Bulko — copy from dashboard, never invent.
- No other MX records may remain alongside ImprovMX's.

## Browser steps (parent agent; logins required)
1. ImprovMX: create free account (sign up with mikellaly1520@gmail.com, verify email),
   add domain ansivo.pro, alias hello → mikellaly1520@gmail.com. No card, no paid plan.
2. Bulko (existing account): Dashboard → Sending domains → Add ansivo.pro → copy DKIM TXT
   value + bnc CNAME target.
3. IT PLUS (Google sign-in mikellaly1520@gmail.com): add the 6 records above exactly;
   leave A/www records untouched.
4. Bulko → Check DNS until domain shows Verified. ImprovMX → Check again until
   "Email forwarding active".
5. Test (not outreach): send one test from an external account TO hello@ansivo.pro and
   confirm it arrives in Gmail; send one Bulko test FROM hello@ansivo.pro to own Gmail and
   confirm SPF/DKIM/DMARC pass in message headers. Only then is the address usable.

## Blockers
- All three panels need live-browser logins (ImprovMX new account + email verification,
  Bulko existing login, IT PLUS Google sign-in) — cannot be done from shell/API here;
  Cloudflare connector is not_connected and is not needed for this route.
- DKIM/bnc values are generated during step 2.
- Bulko free credits are finite (~479 sends); after they run out, sending needs a top-up
  (paid) or migration to Zoho free mailbox. Receiving via ImprovMX stays free.
- DNS propagation: minutes to a few hours (TTL 3600).
