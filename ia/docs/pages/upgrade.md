# Node 7.2 - Upgrade / paywall

*Dialog node, a pure 0.5 Dialog instance, operator-facing. Source of truth for ia/upgrade.html. Cluster 7 Owner share and upgrade, type: dialog, surface [op] operator app. Language: English (US). Mockups are black and white, wireframe level (color arrives at Concept, stage 06). Opened from 7.1 Invite owner + upgrade, and on Free from 4.0, 4.1 and 8.1. It is item 8 and the business model in the product.*

## Dialog: Upgrade / paywall (7.2)

**Purpose:** take the payment for a paid plan, in a focused modal over the page that opened it. The operator confirms the tier, sees the seats and the price computed from team size, enters payment, and upgrades. Because it is a paywall, the recoverable exit ("Stay on Free") is always present, so the operator is never trapped and never charged by surprise. **Jobs:** item 8 (the paid unlock) and the business model. Persona: Priya (operator), upgrading to give Marcus the owner a dashboard.

**URL / slug:** no standalone route; it is a modal over the page that opened it. **Reached from**, on the Free plan only (D-55): 7.1 Invite owner + upgrade (Upgrade and invite), 4.0 Dashboard on Free, 4.1 Team pulse detail on Free, and 8.1 Plan on Free (Upgrade to Starter, or Change to Growth). **Forward:** 7.3 Payment failed (on failure); closing returns to the page of origin; on success the paid page of origin opens, and "Invite sent" follows only after 7.1.

### Content blocks (mobile-first priority)

1. **Dialog title and close**: "Upgrade to Starter", or "Upgrade to Growth" when Growth was chosen on 8.1 (Free to Growth is charged at once, like Free to Starter, D-55), with a close control. The close is the same as Stay on Free: a no-charge exit.
2. **Tier**: the chosen tier, Starter or Growth, and the one line that matters here, the owner dashboard is included (0.6 tiers).
3. **Seats**: the number of seats, prefilled from the current team size (18 in the product), with the per-seat price. Per-seat pricing, so seats drive the total. Under the field one line says that Free covers up to 10 people and how many the team has.
4. **Price**: the computed monthly total (seats times per-seat price, 18 x $5 = $90 in the product), billed monthly. Pricing is a hypothesis [?], benchmarked.
5. **Payment**: a card block (card number, expiry, security code). In production this is a payment-provider element; here it is the structural place for it.
6. **Primary and recoverable exit**: "Upgrade now" (pay) as the primary; "Stay on Free" as the always-present recoverable exit back to the page of origin. On failure the dialog routes to 7.3.

### Components used

The canonical 0.5 Dialog / modal shell (scrim, one centered panel at every width (D-40), with the full a11y contract), the 0.6 plan tier reference (Starter), and standard payment inputs. No new global is invented; this is a 0.5 instance, registered as a 0.5 consumer.

### States

- **Default:** tier (Starter, owner dashboard included), seats prefilled from team size, the computed price, the payment block, Upgrade now, and Stay on Free.
- **Seats changed:** the price total recomputes from the new seat count.
- **Processing payment:** Upgrade now shows an in-progress state; inputs lock; the exit stays available until the charge is submitted.
- **Success:** the dialog closes, the upgrade is applied, and the paid page of origin opens. From 7.1 the invite goes out and "Invite sent" says so; from 4.0, 4.1 or 8.1 nobody was invited and nothing says so (D-55).
- **Failure:** to 7.3 Payment failed (recoverable, with retry and a stay-on-free option), never a hard stop.
- **Stay on Free / close / Esc / scrim click:** dismiss with no charge, returning to the page of origin (the recoverable exit, F3 DE3).

### Primary CTA

Upgrade now (pay the computed monthly total). Stay on Free is the always-present recoverable exit. The paywall is honest: the price is shown before payment, the exit is never hidden, and a failure recovers rather than traps.

### Accessibility (0.5 dialog contract)

`role="dialog"`, `aria-modal="true"`, labelled by the dialog title; focus moves into the dialog on open and is trapped within it; Esc closes (equals Stay on Free); the page of origin behind it is inert; on close, focus returns to the control that opened the dialog. The price and any error are conveyed in text, not by color alone.

### Adaptive (mobile-first)

- **Mobile, base 360px:** the same centered panel as on desktop, not a bottom sheet (D-40): the tier and seats, the price, the payment block, then Upgrade now and Stay on Free. Single column; the dialog scrolls internally if the payment block is tall; nothing horizontally scrolls.
- **Desktop, 900px and up:** a centered modal over the dimmed page of origin, the same content in one column.

### SEO block (noindex)

Upgrade or paywall is a modal inside the authenticated operator app. It is not indexed and carries no schema.

- **robots:** `noindex, nofollow`. It has no standalone URL; it is a modal over the page that opened it.
- **schema.org / hreflang / OG:** none.
- **In-app findability (not SEO, still specified):** the dialog has an accessible name (the title); the price and any error are conveyed in text, not by color alone; the payment inputs are labelled; Upgrade now and Stay on Free are labelled controls; the exit is reachable by keyboard (Esc) and pointer; tap targets at least 44px.

## Canonical reuse and next

Upgrade or paywall is a pure 0.5 Dialog instance (registered as a 0.5 consumer) and reuses the 0.6 tiers; it invents nothing global. It is the business model in the product: an honest paywall with the price shown, the exit always present, and a failure that recovers to 7.3 rather than trapping. Next in cluster 7: 7.3 Payment failed (the recoverable error state), which closes cluster 7.
