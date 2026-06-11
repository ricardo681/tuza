# TUZA Design System

**TUZA: mais que uma marca, um movimento.** TUZA is a Brazilian lifestyle brand of
rolling papers (sedas) and merch — beach chairs, oversized tees, caps, totes, mugs.
The brand voice: challenge the obvious, spark the unexplainable, celebrate
differences. Tagline & hashtag: **"Enrola que Desenrola"** / `#ENROLAQUEDESENROLA`
(wordplay on rolling papers and "getting things going" / good conversation).

Products & surfaces represented here:
1. **Marketing website** (one-page: hero, manifesto, quem somos, valores, loja,
   blog, quero vender/B2B, footer) — recreated in `ui_kits/website/`.
2. **Packaging & merch** (sedas packs, display boxes, apparel) — photo assets in `assets/photos/`.
3. **Social media** (feed posts, carousels) and a **PPT slide template** — recreated in `slides/`.

## Sources

- Local folder `_TUZA/` (attached read-only via File System Access). Key paths:
  - `_TUZA/brandbook-tuza.pdf` (30MB+, could not be copied — over upload limit)
  - `_TUZA/proposta-visual-tuza.pdf` + `_TUZA/telas/*.png` (visual identity proposal, V1 | 2025)
  - `_TUZA/logos/Ativo 4–9@4x.png` (wordmark in 6 official colors — exact palette source)
  - `_TUZA/PPT/ppt-tuza.pptx` (7-slide template; vector stickers extracted from its media)
  - `_TUZA/site/site-tuza-onepage.jpg` + `_TUZA/site/images/*` (website design, sliced)
  - `_TUZA/SOCIALS/` (feed posts, stories, carousel), `_TUZA/PRODUTOS/` (merch mockups)
  - Note: several unrelated game folders (`ColorfulWorlds`, `DeadMansPhone`, etc.) were ignored.

## Content fundamentals

- **Language:** Brazilian Portuguese. Informal "você", direct address.
- **Voice:** imperative, rallying, warm-rebellious. Verbs open sentences:
  *"Desafie o óbvio, acenda a faísca do inexplicável e celebre a beleza das diferenças."*
  *"Junte-se à nossa tribo e descubra como desenrolar uma nova história."*
- **Headlines:** ALL CAPS in display type, short stacked lines, **always end with a
  period**: "ACENDA UMA NOVA IDEIA." / "DESENROLE SUA TUZA AGORA." / "A MELHOR PARTE
  NUNCA FOI A BRISA."
- **Two-beat copy pattern:** big bold statement + soft body counterpoint:
  "NEM TUDO QUE IMPORTA PRECISA SER EXPLICADO." → "Às vezes… só precisa **ser vivido**."
- **Key vocabulary:** tribo, movimento, brisa, conversa, momento, liberdade,
  autenticidade, comunidade, qualidade, rebeldia consciente (the 5 brand values).
- **Wordplay on enrolar/desenrolar** is everywhere. Hashtag set solid: `#ENROLAQUEDESENROLA`.
- **No emoji.** Periods and bold mid-sentence emphasis do the work.
- The lowercase wordmark "tuza." always includes the final period.

## Visual foundations

- **Palette (exact, from official exports):**
  black `#000000`, nude/greige `#E0D0C6` (signature light surface), red `#FE223B`,
  purple `#491684`, yellow `#F9F98A`, green `#006F55`, white `#FFFFFF`,
  ink-navy `#00001F` (only in the wave-flag asset). Pages are either black or nude;
  red/purple/yellow/green are poster colors used as full-bleed blocks in socials.
- **Color pairing rules** (seen in artwork): purple+red, purple+yellow, red+nude,
  yellow+green, green+nude, black+any. Text is never gray — it's black, nude, or a palette color.
- **Type:**
  - Display: **Prohibition Regular** (Fort Foundry) — condensed caps with angular
    corner cuts. ALL CAPS, tight leading (~0.96), stacked short lines.
    *Substituted with Google's "Big Shoulders" 700 — flagged, see tokens/fonts.css.*
  - Body: **Helvetica LT Pro Roman** — substituted with system Helvetica/Arial stack.
  - Accent: **Poppins** (rounded; used on website hero "Enrola que Desenrola." and PPT).
  - Logotype: custom fat soft slab, lowercase "tuza." — exists only as image assets.
- **Motifs:**
  - **Cropped giant letterforms** of the logotype used as background graphics,
    bleeding off canvas edges (e.g. huge "tu" in red over purple).
  - **Stick/pill shapes** — thick rounded diagonal bars scattered as graphic confetti.
  - **Z-slash pattern** — the z letterform repeated as a grid/textile pattern.
  - **Sticker system** — oval badge, starburst "tz.", scalloped seal "ENROLA QUE
    DESENROLA", rainbow wave flag (all in `assets/stickers/` as SVG).
- **Backgrounds:** flat color blocks. No gradients (one exception: a subtle white
  fade at the bottom of B2B benefit cards). No textures except the z-pattern.
- **Photography:** warm, golden-hour, real people in groups laughing/sharing;
  fire pits, rooftops, beach. Dark overlay (~55% black) under nude/red headline text.
- **Buttons:** two species —
  1. *Outline pills:* 1px colored border + same-color label on black (yellow, red,
     green variants); transparent fill. Hover: fill with color, label flips dark.
  2. *Solid CTA:* purple `#491684` fill, yellow display-type label, ~6px radius.
  Small utility buttons (forms, "Avise-me") are white or outline pills with body type.
- **Cards:** rounded 12–20px. On nude: 1px black outline OR off-white `#F2F0EE`
  fill, no shadow. On white: nude `#E0D0C6` fill. No drop shadows anywhere.
- **Forms:** black panel, fields `#15191E` with 1px `#2C333B` border, light
  placeholder, white pill/rect submit.
- **Iconography-as-bullets:** the "t." mark is used as a list bullet.
- **Radii:** chips/fields ~6px; cards 12–20px; pills 999px. Corner-radius is soft
  but never bubble-round on rectangles.
- **Motion:** nothing in source materials → keep it quick and dry (120–200ms
  ease-out fades/fills). No bounces, no parallax.
- **Hover/press:** outline pills fill with their color; links shift to yellow;
  press = slight darken, no shrink animations observed.
- **Layout:** generous vertical rhythm, sections alternate black/nude; centered
  display headlines or hard-left stacked headlines; 4–5-column card rows on desktop.

## Iconography

- **No icon font / icon system** in the brand package. UI icons on the website
  (search, cart, hamburger, social) are simple 1.5px-stroke line glyphs — use
  **Lucide via CDN** as the nearest match (flagged substitution).
- **Brand marks act as icons:** "t." mark (list bullets, avatar), "tz." mark,
  z-square badge — all in `assets/logos/` as recolorable single-path SVGs.
- **Stickers** (`assets/stickers/`) are the brand's real "illustration" layer.
- **One mascot illustration:** `assets/illustrations/mascote-verdinho.png` — a
  green bud character in sneakers (hand-drawn, used on site margins as a sticker).
- **No emoji, no unicode-as-icon.**

## Index

| Path | What |
| --- | --- |
| `styles.css` | Global CSS entry (@imports only) |
| `tokens/` | colors, typography, spacing/radius/motion, fonts, base |
| `assets/logos/` | wordmark PNG ×6 colors, wordmark/t./tz./z-badge SVG (nude), oval badge |
| `assets/stickers/` | oval yellow, starburst purple, seal green, wave flag (SVG) |
| `assets/illustrations/` | mascote-verdinho.png |
| `assets/photos/` | packs, tee, mug, cap, tote product photos |
| `guidelines/cards/` | Design System tab specimen cards |
| `components/core/` | Button, PillButton, Card, Input, TList, TuzaMark, SectionTitle, Logo |
| `ui_kits/website/` | One-page marketing site recreation (interactive) — index.html + chrome.jsx + sections |
| `slides/` | TitleSlide, SectionSlide, ContentSlide, StatementSlide, AssetsSlide (1280×720) |
| `SKILL.md` | Agent-skill entrypoint |
| `exploration/` | Raw reference copies (site slices, telas, ppt media) — not shipped |
