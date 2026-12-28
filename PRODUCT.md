# Product

<!-- impeccable:product-schema 1 -->

Who NutriSavor is for and what it must do. Setup and technical detail are in [README.md](README.md); visual decisions are in [DESIGN.md](DESIGN.md).

## Platform

web

## Users

These descriptions are working assumptions, not the result of user research.

- **Primary:** Thai-speaking people choosing what to eat, who want a dish close to one they like, or one that fits a nutrient target. Often on a phone.
- **Secondary:** reviewers of the machine-learning work who want to see the groups and the model evaluation.

## Product Purpose

NutriSavor compares 1,014 Indian dishes by their nutrients. It succeeds when a visitor finds a suitable dish within a minute and understands why it got its grade.

## Positioning

Matches come from distance across 11 nutrients (KNN), not from ingredients or popularity. Catalogue grades come from fixed limits on sugar, fat and sodium, so each grade can be explained.

## Operating Context

Served by the bundled Python server (`python server.py`). There are no accounts. Only the language and theme choices are remembered, in the visitor's browser.

## Capabilities and Constraints

- Find dishes close to a chosen dish; find dishes close to nutrient targets; estimate a grade from entered nutrients; browse and filter the catalogue; view groups and model evaluation.
- Plain HTML, CSS and JavaScript with no build step. The interface depends on the API in `src/web/server.py`; change both together.
- Thai and English, light and dark.
- Dish names in the data are English with some Hindi transliteration. There are no Thai names and no photos.
- Protein in the data never exceeds 22 g, so higher targets cannot be met.
- 44 dishes list more than 2,300 mg of sodium, and many of these values are implausible. They are shown unchanged with a notice, and sodium is capped at 1,000 mg for comparing and grouping only.
- Not medical or dietary advice.

## Brand Commitments

Name: NutriSavor. Author credit: Dechatorn Laikhain.

## Evidence on Hand

`data/processed/Indian_Food_Nutrition_Processed.csv`; live metrics from `/api/evaluation`. The 98.0% accuracy measures how well the model reproduces the grade rule, not health outcomes. There are no testimonials, users or partners: do not invent any.

## Product Principles

1. The dish task comes first; machine-learning detail is available but never in the way.
2. Every grade shows the nutrient that caused it.
3. Say it in everyday words; put the technical term second.
4. Show weak matches as weak, and doubtful data as doubtful.
