# Project memory

## Product intent & audience

- Landing page for ARKSEG, a company specializing in residential/industrial electrical services and security systems.
- Target deployment: GitHub Pages (static hosting in a repo subfolder — asset paths must be relative, not absolute).
- Audience: potential customers in the Rondônia region (area code 69), seeking electrical/security services.
- Primary conversion: direct WhatsApp contact at the business number (stored in code; never commit other secrets).
- Key features: image carousel showcasing services, electricity-themed animations, premium visual identity using provided logo variations.

## Brand personality & voice

- Professional, trustworthy, high-energy — conveys electrical expertise and safety.
- Premium feel, not generic/cookie-cutter.
- Content in Portuguese (pt-BR), service-focused and clear.

## Visual design & UX direction

- Palette: black, silver/gray tones, and electric blue — derived from the ARKSEG logo.
- Electricity/energy animation effects as a signature visual motif.
- Reusable style skill exists at `.bolt/skills/arkseg-landing-style/SKILL.md` — consult/extend it for visual consistency.
- Structure: hero, service carousel (residential, industrial, security with real photos), process section, FAQ, WhatsApp CTA buttons.
- Responsive navigation; accessibility considerations validated.
- SEO: structured data (JSON-LD) and meta tags included.

## Decisions, constraints & rationale

- Vite + React static build; must work from a GitHub Pages subpath — use relative asset paths everywhere (previously fixed from absolute paths).
- Contact via WhatsApp deep link to the company number; do not hardcode other credentials or secrets in the repo.
- Skill files referenced in requests ("seo-geo", "web-design-guidelines", etc.) were applied to guide design, SEO, and copy.
- Build, type-check, and lint are the validation gates before delivery.

## Open questions & assumptions

- Assumed WhatsApp is the sole contact channel; no form or email confirmed.
- Logo variations provided by user; canonical logo file(s) and usage rules could be documented further.
- Hosting details (custom domain vs. `*.github.io`) not specified.
- Whether the carousel should use user-supplied photos long-term vs. stock/placeholder images.