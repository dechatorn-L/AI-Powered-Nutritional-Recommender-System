# Design

How the NutriSavor web interface looks and why. Values live in `web/style.css`; this file explains them. Users and constraints are in [PRODUCT.md](PRODUCT.md), and setup is in [README.md](README.md).

This covers the interface in `web/` only. The Streamlit dashboard uses Streamlit's own components.

## Idea

A grade is only useful if you can see why. Sugar, fat and sodium are drawn as three aligned tracks split into A, B and C. The marker furthest right decides the grade. Everything else on the page stays quiet.

## Colour

| Token | Light | Dark | Job |
|---|---|---|---|
| `--band` | `#45184b` | `#33123a` | Top bar and search band |
| `--brand` | `#45184b` | `#e3b9ea` | Primary button, selected chip |
| `--bar` | `#7b3a86` | `#d49adf` | Data bars, sliders, focus ring |
| `--ground` / `--surface` | `#f7f4f8` / `#ffffff` | `#180f1c` / `#221728` | Page / panel |
| `--ink` / `--ink-2` | `#24122a` / `#665070` | `#f5edf7` / `#bfaac6` | Text / secondary text |
| `--a`, `--b`, `--c` | green, amber, red | same roles | Grades only |

Aubergine is the brand because green, amber and red already mean A, B and C. Never use those three for anything else, and never show a grade by colour without its letter.

## Type

Anuphan for everything, Thai and Latin. Weight 400 for text, 600 to 650 for emphasis, 700 for the grade letter. The scale is H1 28px (32px in the search band, 24px on phones), H2 20px, body 16px, secondary 15px, notes and small labels 13 to 14px, phone tab labels 12px. Numbers use tabular figures.

## Layout

- Four tasks in the navigation, plus "About" for the machine-learning detail. On phones the navigation moves to the bottom.
- Two columns: the thing being compared stays on the left, results on the right. One column below 860px.
- Results are rows with dividers, not cards. Each row shows the difference from the chosen dish or target; opening a row shows all nutrients.
- One panel per screen at most. No nested panels.
- The sodium target slider stops at 1,000 mg, because comparison treats anything higher as equal.

## Behaviour

- Results update as values change; there is no separate "calculate" step.
- Every state has a next step: loading skeletons, empty results, no match, failed request.
- Each dish has its own address (`#similar/<name>`), so back, forward and sharing work.
- Dishes above 2,300 mg of sodium carry a plain notice (`.data-note`) that the source value may be wrong. It uses neutral colours, because red already means grade C.
- Motion only shows a change of state, and is off when the system asks for reduced motion.

## Wording

Everyday words first, technical term second. Short labels, no decorative line above headings, no emoji.

The API names groups with emoji (for example `🧂 Savoury/Salty`). The interface maps them to its own Thai and English labels in `web/app.js`, so a new group name in `clusterer.py` needs a label there too.
