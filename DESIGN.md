# Design System — Sanni Abioye Family Heritage

## Visual World: Dual-Register Ceremonial & Archival

The Sanni Abioye Family site pairs a ceremonial midnight-navy heritage register with a luminous warm archival parchment ledger, unified by burnished champagne-gold and deep antique-brass accents.

## Color Tokens

### Ceremonial Crown & Drafting-Table Register (Dark)
- **Midnight Navy Deep**: `#06101F` (primary dark ground)
- **Midnight Navy Mid**: `#0A1A32` (crown gradient base, navigation)
- **Midnight Navy Elevated**: `#0F2340` / `#102442` (pedestals, tree nodes)
- **Drafting-Table Canvas**: `#071324` (interactive tree ground with 28px brass dot-grid)
- **Ivory Ink on Dark**: `#F7F3EA` (primary headings & titles)
- **Muted Slate-Ivory on Dark**: `#C2CEDD` / `#9BB0CA` (supporting metadata)
- **Champagne Gold**: `#E8CF7F` (primary highlights, numerals, active connectors)
- **Burnished Gold**: `#D4AF37` (SVG lineage stems, hairline borders, focus rings)

### Archival Parchment Register (Light)
- **Warm Archival Parchment**: `#F7F3EA` (page canvas, `--bg-cream`)
- **Elevated Folio Paper**: `#FFFDFA` (branch folio plates, dossier body)
- **Deep Archival Ink**: `#09182D` (headings, elder names, active controls)
- **Warm Body Ink**: `#363028` (genealogy ledger body text)
- **Warm Umber Secondary**: `#595144` (counts, subtitles, captions — ≥ 6.5:1 on parchment)
- **Deep Antique Brass**: `#7D5B0B` (small-text gold accents on light parchment — ≥ 5.1:1 WCAG AA)
- **Hairline Rules**: `rgba(9, 24, 45, 0.12)` default, `rgba(9, 24, 45, 0.22)` strong

## Typography
- **Display & Elder Names**: `Playfair Display` (serif; italic for epithets and Roman-numeral markers)
- **Dynasty Seals, Ordinals & Monograms**: `Cinzel` (used sparingly for Roman house numerals, branch ordinals, and monogram medallions)
- **Interface, Search & Ledger Copy**: `Plus Jakarta Sans` with `font-variant-numeric: tabular-nums`
- **Title-Case Discipline**: Raw uppercase archival records are formatted into refined Title Case with consistent honorifics (`Pa`, `Alhaji`, `Alhaja`, `Prof.`, `Dr. (Mrs.)`, `Engr.`, `Mr.`, `Mrs.`, `Miss`, `Madam`).

## Portrait & Archival Framing
- **Full Photographs**: Framed with `object-fit: cover; object-position: 50% 18%` and fine brass hairline matting.
- **Transparent Cutout Portraits (`*-removebg-preview.png`)**: Set over warm studio-lit radial backdrops (`object-fit: contain; object-position: center bottom`) so silhouettes feel like commissioned gallery portraits.
- **Unphotographed Elders**: Rendered as engraved concentric-ring SVG dynasty monogram medallions (`RA`, `SA`, `AB`) rather than repeating the site crest.

## Architectural Patterns (`/family`)
- **Ceremonial Crown**: Pa Sanni Abioye monument centered above 3 Maternal House pedestals connected via orthogonal golden SVG stems.
- **Sticky Ancestry Command Bar**: Instant 5-generation relative finder with full clickable ancestry breadcrumbs (`Pa Sanni → House → Primary Branch → Secondary Head → Member`), house filters, and `Pedigree Folio` / `Interactive Tree` toggle.
- **Pedigree Folio**: Branches grouped visually under their 3 Maternal House Chapters with Gen 3 secondary-head previews.
- **Interactive Zoomable Tree**:
  - **Desktop & Fullscreen Spatial Map**: Left-to-Right 5-Column Expanding Pedigree Tree (`Pa Sanni → 3 Maternal Houses → Primary Branches → Gen 3 Secondary Heads → Gen 4 Great-Grandchildren`) on a dark gilded drafting-table canvas with horizontal SVG cubic bezier S-curves, Smart Focus Accordion + Auto-Glide camera framing at ~95–102% readable zoom, optional `Show All 16` panoramic toggle, viewport-centered `+`/`−` zoom, cursor-anchored wheel zoom in Fullscreen Mode (no inline scroll-trap), multi-touch 2-finger pinch-to-zoom, keyboard arrow panning, Guided House Camera Dock (`Pa Sanni`, `House I`, `House II`, `House III`, `Fit All`), and Active-Lineage Golden Trail Illumination.
  - **Mobile Adaptive Vertical Tree (`< 768px`)**: Dark-gilded vertical branching tree with golden lineage spines, 1× readable elder typography, inline Gen 3 sub-branch expansion, ≥ 44px touch targets, unstuck Command Bar on scroll, and a one-tap `Fullscreen Spatial Map` launcher.
- **Archival Dossier Drawer**: Full-height right-hand slide-over folio with 1px vertical brass lineage stems, prev/next sibling stepping (01–16), WhatsApp-ready deep links (`?branch=`), clipboard export, and dedicated `@media print` archival sheet.
