"""Train and compare churn-intention models; save best model + report figures."""
import json
from pathlib import Path

import joblib
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd
from sklearn.ensemble import GradientBoostingClassifier, RandomForestClassifier
from sklearn.inspection import permutation_importance
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (RocCurveDisplay, ConfusionMatrixDisplay, accuracy_score,
                             f1_score, precision_score, recall_score, roc_auc_score)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

ROOT = Path(__file__).resolve().parents[1]
TARGET = "churn_intention"


def main():
    df = pd.read_csv(ROOT / "data" / "customers.csv")
    X, y = df.drop(columns=TARGET), df[TARGET]
    X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)

    models = {
        "Logistic Regression": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000, class_weight="balanced")),
        "Random Forest": RandomForestClassifier(n_estimators=300, class_weight="balanced", random_state=42, n_jobs=-1),
        "Gradient Boosting": GradientBoostingClassifier(random_state=42),
    }

    results, fitted = {}, {}
    for name, m in models.items():
        m.fit(X_tr, y_tr)
        prob, pred = m.predict_proba(X_te)[:, 1], m.predict(X_te)
        results[name] = {
            "accuracy": accuracy_score(y_te, pred), "precision": precision_score(y_te, pred),
            "recall": recall_score(y_te, pred), "f1": f1_score(y_te, pred),
            "roc_auc": roc_auc_score(y_te, prob),
        }
        fitted[name] = m

    res = pd.DataFrame(results).T.round(3).sort_values("roc_auc", ascending=False)
    print(res.to_string())
    best = res.index[0]
    print(f"\nBest model: {best}")

    (ROOT / "models").mkdir(exist_ok=True)
    (ROOT / "reports").mkdir(exist_ok=True)
    joblib.dump({"model": fitted[best], "features": list(X.columns), "name": best}, ROOT / "models" / "churn_model.joblib")
    res.to_csv(ROOT / "reports" / "model_comparison.csv")
    (ROOT / "reports" / "metrics.json").write_text(json.dumps({"best": best, **res.loc[best].to_dict()}, indent=2))

    fig, ax = plt.subplots(figsize=(6, 5))
    for name, m in fitted.items():
        RocCurveDisplay.from_estimator(m, X_te, y_te, name=name, ax=ax)
    ax.plot([0, 1], [0, 1], "k--", lw=0.8)
    ax.set_title("ROC curves")
    fig.tight_layout(); fig.savefig(ROOT / "reports" / "roc_curves.png", dpi=150); plt.close(fig)

    fig, ax = plt.subplots(figsize=(4.5, 4))
    ConfusionMatrixDisplay.from_estimator(fitted[best], X_te, y_te, ax=ax, colorbar=False)
    ax.set_title(f"Confusion matrix - {best}")
    fig.tight_layout(); fig.savefig(ROOT / "reports" / "confusion_matrix.png", dpi=150); plt.close(fig)

    imp = permutation_importance(fitted[best], X_te, y_te, scoring="roc_auc", n_repeats=10, random_state=42)
    imp = pd.Series(imp.importances_mean, index=X.columns).sort_values()
    imp.to_csv(ROOT / "reports" / "feature_importance.csv", header=["importance"])
    fig, ax = plt.subplots(figsize=(6.5, 5))
    imp.plot.barh(ax=ax, color="#2a6f97")
    ax.set_title("What drives churn intention (permutation importance, AUC drop)")
    fig.tight_layout(); fig.savefig(ROOT / "reports" / "feature_importance.png", dpi=150); plt.close(fig)
    print("\nTop drivers:\n", imp.sort_values(ascending=False).head(6).round(3).to_string())


if __name__ == "__main__":
    main()
