# NutriSavor

[![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-3776ab?logo=python&logoColor=white)](https://www.python.org/)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-1.3%2B-f7931e?logo=scikitlearn&logoColor=white)](https://scikit-learn.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-45184b)](LICENSE)

NutriSavor compares 1,014 Indian dishes by their nutrients. Choose a dish to find others with similar values, or set nutrient targets and see which dishes come closest. Every dish has an A, B or C grade, and the interface shows which nutrient decided it.

It includes a web interface in Thai and English, a JSON API, a Streamlit dashboard and a Python interface, all using the same engine.

![Dishes similar to Butter chicken, with its grade explained on the left](assets/screenshots/similar.jpg)

**ภาษาไทย:** NutriSavor เทียบสารอาหาร 11 ชนิดของอาหารอินเดีย 1,014 เมนู ใช้หาเมนูที่ใกล้เคียงกับจานที่ชอบหรือใกล้เป้าหมายสารอาหารที่ตั้งไว้ และบอกเหตุผลของเกรด A, B, C ทุกเมนู ติดตั้งแล้วรัน `python server.py --host 127.0.0.1` จากนั้นเปิด <http://localhost:8000> หน้าเว็บเริ่มต้นเป็นภาษาไทย

## Contents

- [Features](#features)
- [Quick start](#quick-start)
- [How it works](#how-it-works)
- [Data](#data)
- [Evaluation](#evaluation)
- [Limitations](#limitations)
- [Python usage](#python-usage)
- [REST API](#rest-api)
- [Project structure](#project-structure)
- [References](#references)
- [License and author](#license-and-author)

## Features

| Task | What it does | Method |
|---|---|---|
| Similar dishes | Finds the dishes closest to one you choose and shows the difference in each nutrient | K-nearest neighbours on 11 standardised nutrients |
| Nutrient targets | Finds the dishes closest to the values you set | The same distance, measured from your targets |
| Grade check | Estimates a grade from the nutrients you enter | Random forest |
| All dishes | Searches, filters and sorts the full catalogue | |
| About | Shows a map of all dishes, five nutrient groups and the model evaluation | K-means and PCA |

The web interface works on phones and desktops and has light and dark themes.

<details>
<summary>More screenshots</summary>

Nutrient targets:

![Nutrient targets with presets and sliders, and the closest dishes](assets/screenshots/targets.jpg)

Food map:

![Map of all dishes with one nutrient group highlighted](assets/screenshots/about.jpg)

</details>

## Quick start

You need Python 3.10 or later.

```bash
git clone https://github.com/dechatorn-L/AI-Powered-Nutritional-Recommender-System.git
cd AI-Powered-Nutritional-Recommender-System
pip install -r requirements.txt
python server.py --host 127.0.0.1 --port 8000
```

Open <http://localhost:8000>. The models are trained in memory on the first request, so there are no model files to download.

> [!NOTE]
> Without `--host 127.0.0.1`, the server listens on every network interface. It has no authentication and allows requests from any origin, so use it for local work and demonstrations, not on the public internet.

| Command | Purpose |
|---|---|
| `python server.py` | Web interface and REST API |
| `streamlit run app_streamlit.py` | Streamlit dashboard |
| `python engine.py` | Quick check in the terminal: loads the data and prints dishes similar to Butter Chicken |

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/architecture-dark.svg">
  <img src="assets/diagrams/architecture-light.svg" alt="Dish data is cleaned, scored and graded, then used by NutritionAIEngine for similar dishes, groups and grade estimates. The Streamlit dashboard and the REST API use the engine, and the web interface uses the API.">
</picture>

### Similarity

Each dish is a vector of 11 nutrients: energy, carbohydrates, protein, fat, free sugar, fibre, sodium, calcium, iron, vitamin C and folate. Each nutrient is standardised so that its unit does not affect its weight. Similarity comes from the Euclidean distance $d$ between two dishes:

$$\text{match} = \frac{100}{1 + d}$$

A match of 100% means identical values. The percentage ranks dishes; it is not a probability. For nutrient targets, any nutrient you leave out is set to the dataset average.

Sodium above 1,000 mg counts as 1,000 mg when dishes are compared or grouped. [Data](#data) explains why. Displayed values, grades and health scores use the original numbers.

### Grades

| Grade | Rule |
|---|---|
| A (Healthy) | Sugar below 5 g, fat below 5 g **and** sodium below 200 mg |
| B (Moderate) | Everything between A and C |
| C (Limit) | Sugar above 15 g, fat above 20 g **or** sodium above 600 mg |

These limits were chosen for this project. They are not the Singapore Nutri-Grade or the European Nutri-Score, which use different nutrients and thresholds.

Dishes in the catalogue are graded directly by this rule. The grade check uses a random forest trained on those grades. If you leave out protein, carbohydrates or fibre, it uses the dataset average; if you leave out energy, it estimates it with the Atwater factors:

$$\text{energy (kcal)} = 9 \times \text{fat} + 4 \times \text{protein} + 4 \times \text{carbohydrates}$$

### Health score

The health score follows the Nutrient Rich Foods approach (NRF): the percentages of the daily value for five nutrients to encourage, minus those for three nutrients to limit.

$$\text{score} = \sum_{i=1}^{5} \frac{100 \, n_i}{DV_i} - \sum_{j=1}^{3} \frac{100 \, l_j}{DV_j}$$

| Encourage | Daily value | Limit | Daily value |
|---|---|---|---|
| Protein | 50 g | Free sugar | 50 g |
| Fibre | 28 g | Fat | 78 g |
| Vitamin C | 90 mg | Sodium | 2,300 mg |
| Calcium | 1,300 mg | | |
| Iron | 18 mg | | |

This is an adaptation. The published NRF index limits saturated fat rather than total fat, caps each encouraged nutrient at 100% of its daily value, and is calculated per 100 kcal or per serving.

### Groups

K-means divides the dishes into five groups, which are named from their average nutrients. PCA places the dishes on a two-dimensional map.

| Group | Dishes | Average energy |
|---|---:|---:|
| Light dishes | 480 | 118 kcal |
| Savoury and salty | 206 | 185 kcal |
| Sweets | 192 | 314 kcal |
| High fat | 127 | 629 kcal |
| Spices and pickles | 9 | 272 kcal |

## Data

`data/processed/Indian_Food_Nutrition_Processed.csv` holds 1,014 dishes with a name and 11 nutrient values each. The file is required to run the project. The copy in the project root is there for the notebooks.

- **Missing values:** vitamin C and folate are missing for 82 dishes and are filled with the median.
- **Implausible sodium:** 44 dishes list more than 2,300 mg. Many are soups with 4,000 mg or more, while similar soups have 20 to 400 mg. The correct values cannot be recovered from the file, so they are left unchanged and the interface marks them as possibly wrong.
- **Not recorded:** the file does not name its original source or say whether values are per 100 g or per serving.

Of the 1,014 dishes, 129 are graded A, 459 B and 426 C.

## Evaluation

The grade model is tested on a stratified 20% hold-out set of 203 dishes.

| Grade | Precision | Recall | F1 | Dishes |
|---|---:|---:|---:|---:|
| A | 1.000 | 0.923 | 0.960 | 26 |
| B | 0.958 | 1.000 | 0.979 | 92 |
| C | 1.000 | 0.977 | 0.988 | 85 |
| **Overall** | | | **0.976** (macro) | **accuracy 98.0%** |

The model learns grades that were created by the fixed rule above, and it sees the same nutrients the rule uses. The accuracy therefore shows how well the model reproduces the rule, not how well it judges whether food is healthy. There is no labelled data for judging the quality of the similar-dish results.

## Limitations

- This is a data science project, not medical or dietary advice.
- Dishes are compared by nutrients only. Ingredients, allergens, portion size, taste and cooking method play no part.
- Some source values are wrong, sodium in particular. A dish with an incorrect sodium value also has an incorrect grade and health score.
- No dish has more than 22 g of protein, so higher protein targets cannot be matched.
- Dish names are in English, some with a Hindi transliteration. Thai names are not available.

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

`recommend_dish` ignores upper and lower case. If no name matches exactly, it uses the first name that contains the text. If nothing matches, it returns `"success": False` with an `error` message.

## REST API

The base URL is `http://localhost:8000`. Responses are JSON.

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
| | `limit`, `offset` | `50`, `0` | Paging, whole numbers |
| `/api/recommend/dish` | `name` | required | Dish name, matched as in Python |
| | `k` | `5` | Number of results |
| `/api/recommend/target` | `Calories`, `Protein`, `Carbohydrates`, `Fats`, `Free Sugar`, `Fibre`, `Sodium`, `Calcium`, `Iron`, `Vitamin C`, `Folate` | dataset average | Targets in kcal, g, mg or µg, as in the data |
| | `k` | `5` | Number of results |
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

A missing `name` returns status 400. A dish that is not found returns status 200 with `"success": false`, so check `success` as well as the status code.

## Project structure

```
├── server.py                  Starts the web interface and REST API
├── app_streamlit.py           Streamlit dashboard
├── engine.py                  Quick check in the terminal
├── requirements.txt           Python packages (minimum versions)
├── src/
│   ├── engine.py              NutritionAIEngine: loads data, trains and serves the models
│   ├── default_data.py        Small set of sample dishes
│   ├── preprocessing/
│   │   └── data_processor.py  Missing values, health score, grade rule, sodium cap
│   ├── modeling/
│   │   ├── recommender.py     Similar dishes and nutrient targets
│   │   ├── clusterer.py       Groups and map coordinates
│   │   ├── classifier.py      Grade model
│   │   └── evaluator.py       Metrics and statistics
│   └── web/
│       └── server.py          HTTP server and API routes
├── web/                       Web interface: HTML, CSS and JavaScript, no build step
├── data/                      Raw and processed dish data
├── data.ipynb                 Exploratory analysis
├── model1.ipynb               First model experiments
├── assets/                    Diagram and screenshots used in this file
├── PRODUCT.md                 Who the product is for and what it must do
└── DESIGN.md                  How the web interface looks and why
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
