# Project memory

## Product intent & audience

- Urban Stays: remote property management & hospitality services company.
- Connects landlords with tenants; also serves hotels and restaurants.
- No physical office — operates via a remote workshop model.
- Pricing is not fixed; business model is brokerage/connection-based rather than fixed-fee service.

## Brand personality & voice

- Warm, modern, professional hospitality tone.
- Rwanda/Kigali-focused positioning in messaging.
- Trustworthy connector identity (linking property owners with guests/platforms).

## Visual design & UX direction

- Color palette derived from attached logo: black, cream, and ochre.
- Warm, modern hospitality imagery paired with Kigali city views.
- Responsive single-page landing layout with: hero, services, remote-workshop story, FAQs, enquiry form with success confirmation.
- Interactive navigation, refined hover interactions, mobile-friendly behavior.
- Logo and icons sourced from lucide-react.

## Decisions, constraints & rationale

- Framework: Vite + React + Tailwind CSS + lucide-react; use `@/` path alias for imports.
- Avoid installing additional UI/icon packages unless explicitly requested.
- Services represented on the site:
  - Channel manager integration connecting Booking.com, Agoda, and similar booking platforms.
  - SiteMinder integration for unifying booking platforms for hotels and restaurants.
  - Property photography, video, and digital promotion.
  - Website development and online presentation for properties.
  - Guest enquiry and reservation coordination.
- Remote-only positioning emphasized throughout the site; no physical address shown.

## Open questions & assumptions

- Exact logo file and precise ochre/cream hex values may need confirmation; current palette inferred from described black-cream-ochre identity.
- Enquiry form currently front-end only (success confirmation shown); backend/email delivery not yet implemented.
- Non-fixed pricing model is communicated conceptually; no pricing tiers shown on site.
- Assumed target geography is Rwanda/Kigali based on messaging; confirm if broader markets should be reflected.