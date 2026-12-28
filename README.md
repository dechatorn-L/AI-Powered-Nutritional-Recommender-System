# NutriSavor

**English** | [ภาษาไทย](README.th.md)

[![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-3776ab?logo=python&logoColor=white)](https://www.python.org/)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-1.3%2B-f7931e?logo=scikitlearn&logoColor=white)](https://scikit-learn.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-45184b)](LICENSE)

NutriSavor compares 1,014 Indian dishes by their nutrients. Pick a dish you like to find others with similar values, or set nutrient targets and see which dishes come closest. Every dish has a grade of A, B or C, and you can see which nutrient decided it.

You can use it from a web app in Thai or English, a Streamlit dashboard, Python, or a JSON API.

![Dishes similar to Butter chicken, with its grade explained on the left](assets/screenshots/similar.jpg)

## Features

- **Similar dishes:** find the dishes closest to one you pick, and see how far each nutrient differs.
- **Targets:** set the nutrients you want and see which dishes come closest.
- **Grade:** enter the nutrients of any food and let the model estimate its grade.
- **All dishes:** search, filter and sort the full list of 1,014.
- **About:** explore the food map, its five groups and the model's test results.

The web app works on phones and desktops, with light and dark themes.

| Targets | Food map |
|---|---|
| ![Nutrient targets with presets and sliders, and the closest dishes](assets/screenshots/targets.jpg) | ![Map of all dishes with one nutrient group highlighted](assets/screenshots/about.jpg) |

## Quick start

You need Python 3.10 or later.

```bash
git clone https://github.com/dechatorn-L/AI-Powered-Nutritional-Recommender-System.git
cd AI-Powered-Nutritional-Recommender-System
pip install -r requirements.txt
python server.py --host 127.0.0.1 --port 8000
```

Open <http://localhost:8000>. The first page takes a moment because the models are trained in memory each time the server starts. There are no model files to download.

> [!IMPORTANT]
> Without `--host 127.0.0.1`, the server listens on every network interface. It has no login and accepts requests from any website, so keep it to your own machine or a demo and off the public internet.

| Command | Purpose |
|---|---|
| `python server.py` | Web app and REST API |
| `streamlit run app_streamlit.py` | Streamlit dashboard |
| `python engine.py` | Quick try in the terminal: prints dishes similar to Butter Chicken |

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/architecture-dark.svg">
  <img src="assets/diagrams/architecture-light.svg" alt="Dish data is cleaned, scored and graded, then used by NutritionAIEngine for similar dishes, groups and grade estimates. The Streamlit dashboard and the REST API use the engine, and the web interface uses the API.">
</picture>

### Similarity

Dishes are compared on 11 nutrients: energy, carbohydrates, protein, fat, free sugar, fibre, sodium, calcium, iron, vitamin C and folate. Each one is standardised first, so a nutrient measured in milligrams does not outweigh one measured in grams. A K-nearest neighbours search then finds the dishes at the smallest Euclidean distance $d$, which is shown as a percentage:

$$\text{match} = \frac{100}{1 + d}$$

Use the percentage to rank dishes. It is not a probability. If you leave a nutrient out of your targets, the dataset average is used for it.

Sodium above 1,000 mg counts as 1,000 mg when dishes are compared or grouped, because some source values are implausibly high (see [Data](#data)). Displayed values, grades and health scores still use the original numbers.

### Grades

| Grade | Rule |
|---|---|
| A (Healthy) | Sugar below 5 g, fat below 5 g **and** sodium below 200 mg |
| B (Moderate) | Everything between A and C |
| C (Limit) | Sugar above 15 g, fat above 20 g **or** sodium above 600 mg |

These limits were chosen for this project. Singapore's Nutri-Grade and Europe's Nutri-Score are separate systems with different nutrients and thresholds.

Listed dishes are graded directly by this rule. The Grade page uses a random forest trained on those grades. If you leave out protein, carbohydrates or fibre, it assumes the dataset average. If you leave out energy, it works it out with the Atwater factors:

$$\text{energy (kcal)} = 9 \times \text{fat} + 4 \times \text{protein} + 4 \times \text{carbohydrates}$$

### Health score

The health score is adapted from the Nutrient Rich Foods (NRF) index. It adds up the percentage of the daily value for five nutrients to encourage, then subtracts the same for three nutrients to limit.

$$\text{score} = \sum_{i=1}^{5} \frac{100 \times n_i}{DV_i} - \sum_{j=1}^{3} \frac{100 \times l_j}{DV_j}$$

| Encourage | Daily value | Limit | Daily value |
|---|---|---|---|
| Protein | 50 g | Free sugar | 50 g |
| Fibre | 28 g | Fat | 78 g |
| Vitamin C | 90 mg | Sodium | 2,300 mg |
| Calcium | 1,300 mg | | |
| Iron | 18 mg | | |

The published index uses saturated fat instead of total fat, caps each encouraged nutrient at 100% of its daily value, and is calculated per 100 kcal or per serving.

### Groups

K-means splits the dishes into five groups, named after their average nutrients. PCA gives each dish its place on the 2D map.

| Group | Dishes | Average energy |
|---|---:|---:|
| Light dishes | 480 | 118 kcal |
| Savoury and salty | 206 | 185 kcal |
| Sweets | 192 | 314 kcal |
| High fat | 127 | 629 kcal |
| Spices and pickles | 9 | 272 kcal |

## Data

The data is in `data/processed/Indian_Food_Nutrition_Processed.csv`: 1,014 dishes, each with a name and 11 nutrient values. Of these, 129 are graded A, 459 B and 426 C. The copy in the project root is there for the notebooks.

- **Missing values:** 82 dishes have no vitamin C or folate, so the median is used.
- **Doubtful sodium:** 44 dishes list more than 2,300 mg. Many are soups listed at 4,000 mg or more, while similar soups have 20 to 400 mg. The file gives no way to work out the right values, so they are left as they are and the web app warns that they may be wrong.
- **Source and units:** the file does not say where the data came from, or whether values are per 100 g or per serving.

If the file cannot be read, the engine logs a warning and uses eight sample dishes. That is enough to look around the web app but not to test the model.

## Evaluation

The grade model was tested on 203 dishes it had not seen (20% of the data, split in proportion to the grades).

| Grade | Precision | Recall | F1 | Dishes |
|---|---:|---:|---:|---:|
| A | 1.000 | 0.923 | 0.960 | 26 |
| B | 0.958 | 1.000 | 0.979 | 92 |
| C | 1.000 | 0.977 | 0.988 | 85 |
| **Overall** | | | **0.976** (macro) | **accuracy 98.0%** |

The grades it learns come from the fixed rule above, and it sees the same nutrients the rule uses. So 98.0% tells you how well the model copies the rule, not whether a dish is healthy. There is no labelled data to score the similar-dish results against.

## Limitations

- This is a data science project, not medical or dietary advice.
- Only nutrients are compared. Ingredients, allergens, portion size, taste and cooking method play no part.
- Some source values are wrong, sodium in particular. A dish with the wrong sodium also gets the wrong grade and health score.
- No dish has more than 22 g of protein, so a higher target has no close match.
- Dish names are in English, some with a Hindi transliteration. There are no Thai names yet.

## Python usage

Run this from the project root:

```python
from src.engine import get_engine

engine = get_engine()

# Dishes similar to a dish
result = engine.recommend_dish("Butter chicken", top_k=3)
for dish in result["recommendations"]:
    print(dish["name"], dish["match_pct"], dish["grade"])

# Dishes close to nutrient targets
result = engine.recommend_target({"Calories": 150, "Protein": 15, "Sodium": 200}, top_k=3)
for dish in result["recommendations"]:
    print(dish["name"], dish["match_pct"])

# Grade estimate
result = engine.predict_grade(sugar=2.5, fat=4.0, sodium=150.0)
print(result["grade"], result["confidence"])
```

Upper and lower case make no difference in dish names. Without an exact match, `recommend_dish` takes the first name that contains your text. If there is none, it returns `"success": False` with an `error` message.

## REST API

Start the server and call `http://localhost:8000`. Responses are JSON.

| Method | Endpoint | Returns |
|---|---|---|
| `GET` | `/api/status` | Dish count, model accuracy, uptime and data file |
| `GET` | `/api/dishes` | Catalogue with search, filters and paging |
| `GET` | `/api/recommend/dish` | Dishes similar to a dish |
| `POST` | `/api/recommend/target` | Dishes close to nutrient targets |
| `POST` | `/api/grade/predict` | Grade estimate with class probabilities |
| `GET` | `/api/clusters` | Groups and map coordinates |
| `GET` | `/api/evaluation` | Accuracy, confusion matrix and feature importance |
| `GET` | `/api/distribution` | Summary statistics for each nutrient and grade counts |

### Parameters

| Endpoint | Parameter | Default | Description |
|---|---|---|---|
| `/api/dishes` | `q` | | Text contained in the dish name |
| | `category` | | Exact group name as returned by `/api/clusters` |
| | `grade` | | `A`, `B` or `C` |
| | `limit`, `offset` | `50`, `0` | Paging, whole numbers of 0 or more |
| `/api/recommend/dish` | `name` | required | Dish name, matched as in Python |
| | `k` | `5` | Number of results, at least 1 |
| `/api/recommend/target` | `Calories`, `Protein`, `Carbohydrates`, `Fats`, `Free Sugar`, `Fibre`, `Sodium`, `Calcium`, `Iron`, `Vitamin C`, `Folate` | dataset average | Targets in kcal, g, mg or µg, as in the data |
| | `k` | `5` | Number of results, at least 1 |
| `/api/grade/predict` | `sugar`, `fat`, `sodium` | `0` | Amounts in g, g and mg |
| | `protein`, `carb`, `fiber`, `calories` | estimated | Optional |

### Examples

```bash
curl "http://localhost:8000/api/recommend/dish?name=Butter+chicken&k=3"
```

```bash
curl -X POST http://localhost:8000/api/grade/predict \
  -H "Content-Type: application/json" \
  -d '{"sugar": 2.5, "fat": 4, "sodium": 150}'
```

```json
{
  "success": true,
  "grade": "A (Healthy)",
  "confidence": 0.83,
  "estimated_calories": 128.4,
  "atwater_used": true,
  "probabilities": { "A (Healthy)": 0.83, "B (Moderate)": 0.17, "C (Limit)": 0.0 },
  "inputs": {
    "sugar_g": 2.5, "fat_g": 4.0, "sodium_mg": 150.0,
    "protein_g": 4.8, "carb_g": 18.4, "fiber_g": 2.0, "calories_kcal": 128.4
  },
  "warnings": []
}
```

Errors have the form `{"success": false, "error": "..."}`:

| Status | When |
|---|---|
| 400 | `name` is missing, a number is not valid or is negative, `k` is below 1, or the body is not a JSON object |
| 200 | The dish is not found, so check `success` as well as the status code |
| 500 | Unexpected server error; details are in the server's terminal |

## Project structure

```
├── server.py                  Starts the web app and REST API
├── app_streamlit.py           Streamlit dashboard
├── engine.py                  Quick check in the terminal
├── requirements.txt           Python packages (minimum versions)
├── src/
│   ├── engine.py              NutritionAIEngine: loads data, trains and serves the models
│   ├── default_data.py        Eight sample dishes, used if the data file is missing
│   ├── preprocessing/
│   │   └── data_processor.py  Missing values, health score, grade rule, sodium cap
│   ├── modeling/
│   │   ├── recommender.py     Similar dishes and nutrient targets
│   │   ├── clusterer.py       Groups and map coordinates
│   │   ├── classifier.py      Grade model
│   │   └── evaluator.py       Metrics and statistics
│   └── web/
│       └── server.py          HTTP server and API routes
├── web/                       Web app: HTML, CSS and JavaScript, no build step
├── data/                      Raw and processed dish data
├── data.ipynb                 Exploratory analysis
├── model1.ipynb               First model experiments
├── assets/                    Diagram and screenshots used in this file
├── PRODUCT.md                 Who the product is for and what it must do
└── DESIGN.md                  How the web app looks and why
```

## References

**Nutrient profiling**

- Drewnowski, A. (2010). The Nutrient Rich Foods Index helps to identify healthy, affordable foods. *The American Journal of Clinical Nutrition*, 91(4), 1095S–1101S. [doi:10.3945/ajcn.2010.28450D](https://doi.org/10.3945/ajcn.2010.28450D) ([PubMed](https://pubmed.ncbi.nlm.nih.gov/20181811/))
- Fulgoni, V. L., Keast, D. R., & Drewnowski, A. (2009). Development and validation of the nutrient-rich foods index: a tool to measure nutritional quality of foods. *The Journal of Nutrition*, 139(8), 1549–1554. [doi:10.3945/jn.108.101360](https://doi.org/10.3945/jn.108.101360) ([PubMed](https://pubmed.ncbi.nlm.nih.gov/19549759/))
- Drewnowski, A., & Fulgoni, V. (2008). Nutrient profiling of foods: creating a nutrient-rich food index. *Nutrition Reviews*, 66(1), 23–39. [doi:10.1111/j.1753-4887.2007.00003.x](https://doi.org/10.1111/j.1753-4887.2007.00003.x) ([PubMed](https://pubmed.ncbi.nlm.nih.gov/18254882/))

**Front-of-pack grades, for comparison**

- Health Promotion Board, Singapore. [Measures for Nutri-Grade](https://hpb.gov.sg/healthy-living/food-beverage/nutri-grade).
- Julia, C., & Hercberg, S. (2017). Development of a new front-of-pack nutrition label in France: the five-colour Nutri-Score. *Public Health Panorama*, 3(4).

**Energy factors**

- Atwater, W. O., & Bryant, A. P. (1906). [*The Chemical Composition of American Food Materials*](https://ars.usda.gov/ARSUserFiles/80400530/pdf/hist/oes_1906_bul_28re.pdf) (rev. ed.). U.S. Department of Agriculture, Office of Experiment Stations, Bulletin 28.
- FAO (2003). *Food energy: methods of analysis and conversion factors*. FAO Food and Nutrition Paper 77.

**Machine learning**

- Breiman, L. (2001). Random forests. *Machine Learning*, 45(1), 5–32. [doi:10.1023/A:1010933404324](https://doi.org/10.1023/A:1010933404324)
- Cover, T., & Hart, P. (1967). Nearest neighbor pattern classification. *IEEE Transactions on Information Theory*, 13(1), 21–27. [doi:10.1109/TIT.1967.1053964](https://doi.org/10.1109/TIT.1967.1053964)

## License and author

The code is released under the [MIT License](LICENSE).

Dechatorn Laikhain, data scientist and machine learning engineer. [LinkedIn](https://www.linkedin.com/in/dechatorn-laikhain-0b89953a2)
