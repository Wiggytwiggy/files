# The Curiosity Cubes Project

A Next.js 14 promotional site presenting the Curiosity Cubes project — a research investigation into prototype play tools for early childhood settings.

## What this is

- **Research prototype documentation**, not a commercial product page
- Built around the project's three primary aims and four prototype features
- Documents the collaboration with Husbands Bosworth CE Primary School
- Foregrounds testing methodology, findings, and the ethical substrate
- Closes with a dark statement section: *A prototype, not a product.*

## Run it

```bash
npm install
npm run dev
```

Then visit `http://localhost:3000`.

## Stack

- **Next.js 14** App Router · TypeScript · React 18
- **Tailwind CSS** with editorial design tokens
- **Framer Motion** for entrance and scroll-triggered reveals
- **Poppins** via `next/font/google` (weights 300–800)

## Design system

Editorial cream palette with near-black ink for type, balanced by grounded pastel accents (sage, moss, bloom, sky, amber). The Status section inverts to deep ink for the closing statement.

| Token   | Hex      | Use                                       |
| ------- | -------- | ----------------------------------------- |
| paper   | #F5EFE6  | Base warm cream                           |
| bone    | #FAF7F2  | Alternate light surface                   |
| chalk   | #EFE7DA  | Slightly deeper cream                     |
| shell   | #F1EAE2  | Warm shell                                |
| mist    | #E8EDE6  | Very pale sage tint                       |
| ink     | #1C1B19  | Primary text (warm near-black)            |
| sage    | #B8C3A6  | Pale sage accent                          |
| moss    | #6B7B5A  | Deeper green — primary accent             |
| bloom   | #E5C8C3  | Dusty pink                                |
| sky     | #BDD0D6  | Powder blue                               |
| amber   | #C9A56F  | Warm pastel — secondary accent            |

## Section map

1. **Hero** — three-line tagline: *Make materials visible. Make play beautiful. Make curiosity irresistible.* — plus hero video and project meta.
2. **Marquee** — vocabulary band.
3. **01 Aims** — three numbered aims.
4. **02 Foundations** — three sources the prototypes draw on.
5. **Marquee** (reverse)
6. **03 Features** — four prototype features.
7. **04 Series** — six specimens, the cube as canvas.
8. **05 Collaboration** — Husbands Bosworth story and the cube-decision turning point.
9. **Quote** — project precept.
10. **06 Testing &amp; Findings** — two-week observation, three findings.
11. **07 Ethics &amp; Materials** — safeguarding and responsible sourcing.
12. **08 Status** — dark inverted statement section: *A prototype, not a product.*
13. **Footer**

## Editing copy

Inline strings in each component file under `components/`. Open the relevant section file and adjust — section heads, lede paragraphs, and item arrays are grouped at the top of each file.

## Assets

All photographs and the hero video live in `public/`. Current set:

- `curiosity-cube.mp4` — hero looping video (1280×720, web-compressed)
- `resin-blocks.png` — Series plate, three cubes on dark ground
- `children-playing.png` — Collaboration plate, light-table session
- `child-hands.jpg` — Testing plate, outdoor cube inspection

Replace with newer captures by keeping the same filenames, or update `src` references in the relevant component.
