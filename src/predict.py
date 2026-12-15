"""Score customers with the trained model.

Usage:
    python src/predict.py                      # demo: score 5 sample customers
    python src/predict.py path/to/customers.csv   # score a CSV (same feature columns)
"""
import sys
from pathlib import Path

import joblib
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]


def risk_band(p):
    return "High" if p >= 0.6 else "Medium" if p >= 0.3 else "Low"


def main():
    bundle = joblib.load(ROOT / "models" / "churn_model.joblib")
    if len(sys.argv) > 1:
        df = pd.read_csv(sys.argv[1])
    else:
        df = pd.read_csv(ROOT / "data" / "customers.csv").sample(5, random_state=1)
    X = df[bundle["features"]]
    out = df.copy()
    out["churn_probability"] = bundle["model"].predict_proba(X)[:, 1].round(3)
    out["risk_band"] = out["churn_probability"].map(risk_band)
    cols = ["satisfaction", "complaints_12m", "churn_probability", "risk_band"]
    print(out[[c for c in cols if c in out]].to_string(index=False))
    if len(sys.argv) > 1:
        dest = ROOT / "reports" / "predictions.csv"
        out.to_csv(dest, index=False)
        print(f"\nSaved -> {dest}")


if __name__ == "__main__":
    main()
