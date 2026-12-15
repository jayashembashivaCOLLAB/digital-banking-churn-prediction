# Digital Banking Customer Churn Intention Prediction

Empirical study and working ML model: **Predicting Customer Churn Intention in Digital Banking Services — customer behaviour and service experience.**

## Idea
Churn *intention* is predicted from two construct groups:
- **Service experience** (survey, 1–5 Likert): service quality, app usability, trust & security, perceived value, satisfaction
- **Customer behaviour** (app/transaction data): tenure, logins, transactions, complaints, support contacts, products held, competitor-app use, fee sensitivity

Models compared: Logistic Regression, Random Forest, Gradient Boosting. Best model by ROC-AUC is saved and used for scoring.

## Quick start
```bash
pip install -r requirements.txt
python src/generate_data.py   # synthetic data -> data/customers.csv
python src/train.py           # trains, evaluates, writes models/ and reports/
python src/predict.py         # demo scoring (or: python src/predict.py my.csv)
```

## Use your own data
Replace `data/customers.csv` with your survey/behaviour data using the same column names, with a binary `churn_intention` target (1 = intends to leave). Then rerun `train.py`.

## Outputs (`reports/`)
`model_comparison.csv`, `metrics.json`, `roc_curves.png`, `confusion_matrix.png`, `feature_importance.png`

## Note
The bundled dataset is **synthetic** (for demonstration). Report results from real respondent data in your paper.

## Live demo (HTML)
Open `docs/index.html` in any browser (no install needed) — move the sliders to see the predicted churn probability, risk band and key drivers. Enable **GitHub Pages** (Settings → Pages → branch `main`, folder `/docs`) to host it online.
