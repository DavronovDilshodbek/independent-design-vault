# FORM / FUNCTION — Independent Design Vault

A single-repository collection of **100 independent, static-first web projects**. Each project lives in its own folder under `projects/`, with its own HTML, CSS, JavaScript, visual artwork and project-specific README.

## What makes the collection different

- **100 individual experiences**, with 50 art-direction families and page-specific layouts, typography, palette, geometry and spacing.
- A searchable, filterable index at the repository root (`index.html`).
- No humans, faces, heads, bodies, portraits, avatars, silhouettes, animals, plants or figurative illustrations.
- No photography, external image services, remote fonts, live feeds, audio/video playback, camera, backend, APIs, analytics or tracking.
- Abstract geometric visuals are locally authored SVGs. No sacred text is used as ornament.
- Responsive layouts, keyboard-visible focus, semantic HTML and reduced-motion support.
- Useful tools store data locally in the browser where applicable.

This is a conservative visual-design standard and **not a religious ruling or certification**.

## Repository map

```text
.
├── index.html              # searchable collection gallery
├── vault.css               # collection art direction
├── vault.js                # search, filtering and mobile navigation
├── manifest.json           # 100 project records
├── catalog-art/            # 100 non-figurative SVG poster previews
├── projects/
│   ├── prism-analytics/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── art-direction.css
│   │   ├── script.js
│   │   ├── assets/preview.svg
│   │   └── README.md
│   └── ... (100 projects)
├── VISUAL-STANDARD.md
├── publish_to_github.py
└── LICENSE
```

## Run locally

Python 3 is enough:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`. Each project can also be opened directly at `/projects/<project-slug>/`.

## Publish this as one GitHub repository

Requirements: Git, GitHub CLI (`gh`) and a logged-in account:

```bash
gh auth login
python publish_to_github.py --dry-run
python publish_to_github.py
```

By default the script creates one public repository named `independent-design-vault` and pushes the complete collection. Change the name or visibility with `--name` or `--private`. If the target repository already exists, the script stops rather than overwrite it. No existing repository is modified automatically.

## Technology

HTML5, modern CSS and vanilla JavaScript. No build step, package manager or backend is required.

## Licensing

MIT. Each project includes its own README and licence file. Original SVG geometry and written source are included in the repository.
## Complete project index

| # | Project | Discipline | Art direction | Purpose |
|---:|---|---|---|---|
| 001 | [PRISM](projects/prism-analytics/) | SaaS & dashboards | poster | A calm, high-contrast analytics workspace for teams that want clear decisions instead of noisy dashboards. |
| 002 | [FLOWSTATE](projects/flowstate-workspace/) | SaaS & dashboards | asym-split | A focused project workspace with a gentle rhythm, clear ownership and fewer status meetings. |
| 003 | [APIARY](projects/apiary-developer-docs/) | SaaS & dashboards | sidebar | A documentation-first API portal with readable examples, clear navigation and a tactile technical aesthetic. |
| 004 | [NORTHSTAR](projects/northstar-ai-platform/) | SaaS & dashboards | mono-index | A premium AI product launch page that explains its value with clarity, trust and a considered interface. |
| 005 | [LUCID](projects/lucid-invoice-studio/) | SaaS & dashboards | bento | A clean invoicing and client finance interface for independent studios and small teams. |
| 006 | [RELAY](projects/relay-customer-support/) | SaaS & dashboards | editorial | A thoughtful support inbox concept built around useful context, calm triage and human responses. |
| 007 | [SIGNAL](projects/signal-brand-monitor/) | SaaS & dashboards | blueprint | A brand listening dashboard concept that turns scattered mentions into a readable narrative. |
| 008 | [FORMCRAFT](projects/formcraft-builder/) | SaaS & dashboards | brutalist | A form builder landing page with a live-feeling static preview and a simple, confident product story. |
| 009 | [STUDIO BOOKING](projects/studio-booking-suite/) | SaaS & dashboards | glass | A booking and client scheduling product concept for studios, salons and independent professionals. |
| 010 | [CLOUDVAULT](projects/cloudvault-backup/) | SaaS & dashboards | catalog | A reassuring cloud backup product experience focused on transparency, simplicity and dependable routines. |
| 011 | [RITUAL](projects/ritual-brewing-objects/) | Commerce & objects | dashboard | A product-led storefront for grinders, kettles, scales and carefully engineered brewing tools. |
| 012 | [SUNDAY OBJECTS](projects/sunday-objects-store/) | Commerce & objects | cinema | A curated home goods shop with tactile details, generous whitespace and a gallery-like product grid. |
| 013 | [FIELDWORK](projects/fieldwork-instruments/) | Commerce & objects | swiss | A technical equipment catalogue focused on durable instruments, field cases and modular storage. |
| 014 | [FORM / SURFACE](projects/form-surface-market/) | Commerce & objects | orbit | A curated material library for architectural finishes, tactile surfaces and precise colour studies. |
| 015 | [MAISON SCENT](projects/maison-scent-lab/) | Commerce & objects | terminal | A refined fragrance storefront with ingredient stories, note pyramids and collectible bottle layouts. |
| 016 | [CERAMIC HOUSE](projects/ceramic-house-market/) | Commerce & objects | paper | A studio ceramics shop that celebrates form, maker notes, glaze textures and small-batch objects. |
| 017 | [KINFIELD](projects/kinfolk-home-goods/) | Commerce & objects | split-panel | A contemporary home essentials storefront with a clean catalog, material stories and useful product filters. |
| 018 | [PACE / OBJECTS](projects/pace-equipment-store/) | Commerce & objects | timeline | A storefront for timing devices, training accessories and technical equipment with a clean industrial aesthetic. |
| 019 | [FOLIO](projects/folio-paper-house/) | Commerce & objects | stacked | A premium stationery and print studio catalogue for notebooks, paper stock, binding and desk objects. |
| 020 | [LUMEN](projects/lumen-lighting-market/) | Commerce & objects | magazine | A lighting catalogue for sculptural fixtures, architectural illumination and carefully specified finishes. |
| 021 | [STILL / OBJECT](projects/still-object-archive/) | Creative & editorial | material | A studio portfolio of object studies, material compositions and architectural details. |
| 022 | [FRAME / MOTION](projects/frame-motion-studio/) | Creative & editorial | architect | A kinetic portfolio for a motion studio, with typographic energy and carefully paced case studies. |
| 023 | [NORTHLINE](projects/northline-architecture/) | Architecture & space | ledger | An architecture practice website with project case studies, material thinking and a strong editorial grid. |
| 024 | [PAPERPLANE](projects/paperplane-creative-agency/) | Creative & editorial | gallery | A playful but precise creative agency portfolio for strategy, identity and digital experiences. |
| 025 | [AFTERHOURS](projects/afterhours-cinema-archive/) | Creative & editorial | type-led | A typographic archive for cinema identity, projection design, title systems and screening-room graphics. |
| 026 | [FORM / TYPE](projects/typefoundry-specimen/) | Creative & editorial | radial | A typographic specimen site showing families, weights, editorial use cases and font personality. |
| 027 | [CHROMA FIELD](projects/chroma-interactive-art/) | Creative & editorial | gridlab | An experimental digital art portfolio using layered gradients, geometric compositions and playful interactions. |
| 028 | [WOVEN](projects/woven-materials-atelier/) | Commerce & objects | archive | A material-focused studio catalogue for technical textiles, woven samples and surface specifications. |
| 029 | [FORM OBJECTS](projects/form-object-design/) | Commerce & objects | product | A product design portfolio with object studies, prototypes, production details and restrained art direction. |
| 030 | [TONE / INSTRUMENT](projects/tone-instrument-studio/) | Creative & editorial | utility | A product and identity studio for audio hardware, monitoring equipment and acoustic objects. |
| 031 | [OPEN SYLLABUS](projects/open-syllabus-academy/) | Learning & reference | wide-type | An open learning platform concept with course paths, mentor notes and a welcoming academic interface. |
| 032 | [LITTLE LAB](projects/little-lab-science-club/) | Learning & reference | vertical-rail | A playful science education site with experiment cards, family-friendly learning paths and vivid diagrams. |
| 033 | [LINGUA HOUSE](projects/lingua-language-school/) | Learning & reference | offset-cards | A language learning school website with course levels, teaching approach and a clear enrollment journey. |
| 034 | [ATLAS MATH](projects/atlas-math-explorer/) | Learning & reference | quiet-luxe | An interactive visual math learning concept using diagrams, formula cards and guided explanations. |
| 035 | [FIELD NOTES](projects/field-notes-journal/) | Creative & editorial | contrast | An editorial journal for essays, field observations and thoughtful long-form writing. |
| 036 | [TOMORROW / NOW](projects/tomorrow-tech-magazine/) | Creative & editorial | modular | A modern technology magazine concept with feature stories, explainers and a strong reading experience. |
| 037 | [QUIET LIBRARY](projects/quiet-library-catalog/) | Creative & editorial | specimen | A calm library catalog concept with curated shelves, book notes and simple discovery filters. |
| 038 | [MAKERS WEEKEND](projects/makers-weekend-workshops/) | Creative & editorial | technical | A workshop and class listing site for practical creative skills, small groups and weekend learning. |
| 039 | [PIXEL SCHOOL](projects/pixel-school-design/) | Creative & editorial | slab | A design school landing page with a clear curriculum, portfolio outcomes and mentor-led learning. |
| 040 | [SCHOLAR ROOM](projects/scholar-study-room/) | Learning & reference | gallery-wall | A study planning interface concept with focused sessions, learning goals and progress signals. |
| 041 | [QUARTZ](projects/quartz-precision-lab/) | Architecture & space | minimal | A laboratory-style website for precision measurement, material testing and technical calibration services. |
| 042 | [STONEBRIDGE](projects/stonebridge-legal/) | Architecture & space | diagonal | A modern legal practice website with readable service areas, process explanations and contact pathways. |
| 043 | [CEDAR PEAK](projects/cedar-peak-real-estate/) | Architecture & space | frame | A property discovery concept with listing cards, area notes and an editorial approach to real estate. |
| 044 | [TABLE / OBJECT](projects/tableware-object-house/) | Commerce & objects | notebook | A product catalogue for ceramic tableware, glass objects and architectural dining accessories. |
| 045 | [MONOLITH STAY](projects/monolith-stay-architecture/) | Architecture & space | matrix | A hospitality concept focused on room layouts, architectural details, material palettes and clear stay information. |
| 046 | [COMMONROOM](projects/commonroom-coworking/) | Architecture & space | columnar | A coworking space website with membership options, space details and a visit request interface. |
| 047 | [BLUE HOUR](projects/blue-hour-architecture-routes/) | Architecture & space | floating | An editorial destination guide built around architecture, urban routes and measured spatial experiences. |
| 048 | [OPEN ACCESS](projects/open-access-foundation/) | Learning & reference | monolith | A digital-first foundation concept focused on open educational resources, public archives and access to information. |
| 049 | [GRID / CITY](projects/grid-city-archive/) | Architecture & space | fieldnote | An architectural archive exploring city grids, block patterns, measured streetscapes and urban form. |
| 050 | [URBAN FORM](projects/urban-form-architecture/) | Architecture & space | light-study | A practice website for facade studies, hardscape systems, exterior materials and built-environment design. |
| 051 | [DAYMARK](projects/daymark-habit-tracker/) | Utilities & productivity | poster | A small daily habit tracker with local-only progress, gentle streaks and no accounts or external services. |
| 052 | [FOCUS LAB](projects/focus-pomodoro-lab/) | Utilities & productivity | asym-split | A minimal focus timer with adjustable sessions, pause and reset controls that run entirely in the browser. |
| 053 | [CLEARPATH](projects/clearpath-budget-planner/) | Utilities & productivity | sidebar | A local budget planning interface with editable income and expense fields and instant totals. |
| 054 | [MARGIN NOTES](projects/readwise-reading-log/) | Utilities & productivity | mono-index | A private reading log prototype with a local book list, notes and reading progress. |
| 055 | [MATERIAL INDEX](projects/material-index-finder/) | Utilities & productivity | bento | A searchable local catalogue of architectural materials with finish, tone and application filters. |
| 056 | [TRIPCRAFT](projects/tripcraft-itinerary-planner/) | Utilities & productivity | editorial | A local itinerary builder that lets you add stops, reorder ideas and keep a simple day plan in the browser. |
| 057 | [STUDYDECK](projects/studydeck-flashcards/) | Utilities & productivity | blueprint | A lightweight flashcard app with flip, next-card and progress controls, entirely client-side. |
| 058 | [BOARDROOM](projects/boardroom-kanban/) | Utilities & productivity | brutalist | A local-first kanban board with add-task controls and simple draggable task columns. |
| 059 | [INNERPAGE](projects/mindful-journal/) | Utilities & productivity | glass | A private journal interface with local autosave, writing prompts and a distraction-light editor. |
| 060 | [SERVICE LOG](projects/hardware-maintenance-planner/) | Utilities & productivity | catalog | A local-first maintenance planner for schedules, inspections, service intervals and equipment records. |
| 061 | [NOIR / ATELIER](projects/noir-luxury-web/) | Geometric design collection | signature / noir luxury web | A restrained study of precision instruments, proportion and material. |
| 062 | [AETHER](projects/aether-liquid-glass/) | Geometric design collection | signature / aether liquid glass | A layered interface study with glass surfaces, measured light and precise hierarchy. |
| 063 | [RAW](projects/raw-brutalist-web/) | Geometric design collection | signature / raw brutalist web | A hard-edged typographic system built from blocks, grids and uncompromising contrast. |
| 064 | [ATELIER](projects/atelier-editorial/) | Geometric design collection | signature / atelier editorial | An editorial study of architecture, interiors, materials and spatial composition. |
| 065 | [ORBIT](projects/orbit-retrofuture/) | Geometric design collection | signature / orbit retrofuture | A graphic experiment in orbital geometry, signal systems and retro-future typography. |
| 066 | [FORMA](projects/forma-soft-3d/) | Geometric design collection | signature / forma soft 3d | An object-design showcase built around furniture, lighting, vessels and tactile geometry. |
| 067 | [CUTOUT](projects/cutout-digital-collage/) | Geometric design collection | signature / cutout digital collage | An experimental composition studio using typography, paper planes, blocks and geometric cut-outs. |
| 068 | [MONOLITH](projects/monolith-precision-ui/) | Geometric design collection | signature / monolith precision ui | A refined dashboard study built around measurement, data hierarchy and careful spacing. |
| 069 | [AURORA](projects/aurora-atmosphere/) | Geometric design collection | signature / aurora atmosphere | An abstract hospitality concept built around interior architecture, material, light and calm. |
| 070 | [ARCHIVE](projects/archive-grid-system/) | Geometric design collection | signature / archive grid system | A systematic catalogue of typography, forms, grids and graphic research. |
| 071 | [TESSERA](projects/tessera-geometric-pattern-studio/) | Geometric design collection | dashboard | A browser-based pattern study for Islamic-compatible geometric tiling, modular repetition and ornamental grids. |
| 072 | [MOSAIC ATLAS](projects/mosaic-geometry-atlas/) | Geometric design collection | cinema | An archive of geometric constructions, tile logic, symmetry and modular ornament with no figurative motifs. |
| 073 | [RATIO LAB](projects/ratio-formula-lab/) | Utilities & productivity | swiss | A practical ratio, scale and proportion calculator with instant local results and clear formula notes. |
| 074 | [CONTRAST STUDIO](projects/contrast-checker-studio/) | Utilities & productivity | orbit | A local contrast checker for foreground and background colours with WCAG ratio guidance. |
| 075 | [TYPE SCALE](projects/type-scale-foundry/) | Utilities & productivity | terminal | A typographic scale builder with modular ratios, fluid sizing and copy-ready CSS tokens. |
| 076 | [SPACING LAB](projects/spacing-system-lab/) | Utilities & productivity | paper | A spacing and layout token generator for responsive interfaces, design systems and component libraries. |
| 077 | [GRADIENT ATLAS](projects/gradient-atlas/) | Utilities & productivity | split-panel | A curated gradient playground with editable stops, direction controls and copyable CSS output. |
| 078 | [MARKDOWN WORKBENCH](projects/markdown-workbench/) | Utilities & productivity | timeline | A private in-browser Markdown editor with an instant preview and copyable source. |
| 079 | [JSON INSPECTOR](projects/json-inspector/) | Utilities & productivity | stacked | A client-side JSON formatter, validator and compact viewer with no uploads or server requests. |
| 080 | [SNIPPET VAULT](projects/snippet-vault/) | SaaS & dashboards | magazine | A local code snippet catalogue with language labels, tags and in-browser storage. |
| 081 | [SITEMAP BLUEPRINT](projects/sitemap-blueprint/) | Utilities & productivity | material | A visual sitemap and information architecture planner using editable cards and local storage. |
| 082 | [QUOTE STUDIO](projects/quote-calculator-studio/) | Utilities & productivity | architect | A local project estimate builder with line items, quantities, tax and export-ready totals. |
| 083 | [TALLY BOARD](projects/inventory-tally-board/) | Utilities & productivity | ledger | A local-first inventory board with categories, quantities, status and browser persistence. |
| 084 | [TIMELINE ATELIER](projects/timeline-atelier/) | Utilities & productivity | gallery | A simple timeline planning interface with editable milestones and date ranges. |
| 085 | [ROOM GRID](projects/room-grid-planner/) | Architecture & space | type-led | A simple 2D room layout concept with draggable rectangular furniture blocks and dimension labels. |
| 086 | [LUMEN FIXTURE GALLERY](projects/lumen-fixture-gallery/) | Commerce & objects | radial | A product showcase for pendant, wall and linear lighting with technical notes and finish selections. |
| 087 | [ACOUSTIC FORM](projects/acoustic-form-lab/) | Architecture & space | gridlab | A product and planning concept for acoustic panels, baffles and architectural sound treatments. |
| 088 | [MATERIAL LIBRARY](projects/material-library-index/) | Learning & reference | archive | A curated reference for stone, metal, glass, ceramic and composite architectural materials. |
| 089 | [ARCHLINE](projects/archline-blueprint-studio/) | Architecture & space | product | An architecture portfolio and drawing library built around grids, dimensions and technical line work. |
| 090 | [BLOCK CITY](projects/block-city-builder/) | Architecture & space | utility | A simple block and street pattern editor for urban form studies, entirely in the browser. |
| 091 | [ORBITAL OBSERVATORY](projects/orbital-observatory/) | Learning & reference | wide-type | A static astronomy learning interface with scale diagrams, orbital paths and reference values. |
| 092 | [DATA SHAPE](projects/data-shape-gallery/) | SaaS & dashboards | vertical-rail | A dashboard and chart gallery demonstrating clear data hierarchy, comparisons and compact reports. |
| 093 | [PRINT INDEX](projects/print-index-archive/) | Creative & editorial | offset-cards | A visual archive of print layouts, typographic posters, grid systems and colour studies. |
| 094 | [TYPE SPECIMEN LIBRARY](projects/type-specimen-library/) | Creative & editorial | quiet-luxe | A specimen library for editorial type systems, variable font concepts and responsive typography. |
| 095 | [STATIONERY OBJECTS](projects/stationery-object-store/) | Commerce & objects | contrast | A minimalist shop concept for notebooks, paper, rulers, clips and desk accessories. |
| 096 | [MODULAR FORM](projects/modular-furniture-catalog/) | Commerce & objects | modular | A catalogue of modular seating, tables, shelves and storage shown through abstract product geometry. |
| 097 | [SOLAR ROOF ESTIMATOR](projects/solar-roof-estimator/) | Utilities & productivity | specimen | A browser-only planning calculator for roof area, panel count assumptions and estimated system capacity. |
| 098 | [WATER INDEX](projects/water-use-calculator/) | Utilities & productivity | technical | A local water-use estimator with editable household and facility usage assumptions. |
| 099 | [INDEX 100](projects/digital-archive-catalog/) | Learning & reference | slab | A clean archive interface with searchable records, category filters and local bookmarking. |
| 100 | [LAYOUT PLAYGROUND](projects/css-layout-playground/) | Utilities & productivity | gallery-wall | A front-end layout playground with adjustable grid columns, gaps and responsive previews. |
