# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Extended Sanni Abioye Family (Diaspora & Younger Generations):** Visiting on mobile phones (often via WhatsApp links during reunions or family conversations) to search their own or a relative's name and trace how they connect back to Pa Sanni Abioye.
- **Family Elders & Reunion Guests:** Browsing on tablets, laptops, or big screens to admire the ancestral lineage, verify branch records, and share specific branches with relatives.

## Product Purpose

Preserve and present the official five-generation heritage and genealogy of the Sanni Abioye Family ("Omo Alaaye") of Gbagura, Abeokuta, Ogun State, Nigeria — uniting ceremonial ancestral dignity with effortless relative discovery across 3 maternal houses, 16 primary branches, and 270+ documented descendants.

## Positioning

The living genealogical archive of Pa Sanni Abioye (1856–1944), grounded in Yoruba *idi-igi* (maternal house) lineage structure — connecting every documented descendant directly back through their maternal house and primary branch to the progenitor, rather than displaying a generic flat directory.

## Operating Context

- Shared frequently via WhatsApp deep links among family members across Nigeria and the global diaspora.
- Consulted during Sanni Abioye Family Reunions and personal heritage exploration on both mobile phones and desktop monitors.
- Family members occasionally print or copy individual branch lineages for records and gatherings.

## Capabilities and Constraints

- Built with Next.js 14.2.5 (App Router), React 18.3.1, TypeScript 5.5.4, and custom CSS (`src/app/globals.css`, modular page CSS).
- Genealogy records live in static TypeScript data (`src/data/familyData.ts`); all existing names, relationships, and exports must remain intact and accurate.
- Images are served locally from `public/assets/images/` with `images: { unoptimized: true }` in `next.config.mjs`.
- Three elders currently have no photograph (`wife-3` Rodiat Abioye / Iya Alaro, `child-5` Alhaji Sulayman Abioye, `child-12` Madam Aishat Abioye Balogun); future work must never fabricate portraits for them.

## Brand Commitments

- Keep `Navbar` and `Footer` cohesive with the site's Navy (`#071529` / `#0d2342`), Gold (`#c59b27`), and Warm Parchment (`#fcfbf9`) heritage identity, while elevating `/family` to museum-archive craft.
- Preserve authentic Yoruba/family terminology (*Omo Alaaye*, *Iya Adeagba*, *Awanatu / Iya Onijogi*, *Rodiat Abioye / Iya Alaro*, *Baba Agba*).

## Evidence on Hand

- Real elder portraits in `public/assets/images/family tree/Family 1st gen/` (full photographs for Pa Sanni and Iya Adeagba; transparent PNG cutouts for Iya Onijogi and 14 of the 16 primary children).
- Original historical 16-branch family tree poster at `public/assets/images/Pa sanni tree_LE_photos_v2_faces_x2.jpg`.
- Complete 5-generation documented lineage in `src/data/familyData.ts` (Pa Sanni Abioye, 3 wives, 16 primary children, ~55 secondary heads, 200+ great-grandchildren).

## Product Principles

1. **Dignity before decoration:** Ancestors and elders are presented with archival respect — clear hierarchy, studio-lit portrait curation, and bespoke monogram medallions when a photograph is absent.
2. **Every relative has a visible path home:** Searching any name must immediately reveal their full generational path back to Pa Sanni Abioye.
3. **Structure reflects true family geometry:** The 16 primary children belong visually to their three maternal houses, never a flat undifferentiated grid.
4. **Effortless across reunions and WhatsApp:** Deep-linkable, printable, fast on mobile phones, and readable by elders without zooming.

## Accessibility & Inclusion

- Meet WCAG AA contrast (≥ 4.5:1 for normal text on both dark navy and warm parchment surfaces).
- Full keyboard navigation, visible focus indicators, semantic dialogs/drawers, ≥ 44px mobile touch targets, and `prefers-reduced-motion` support.
