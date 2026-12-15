"""Generate a synthetic digital-banking survey + behaviour dataset.

Constructs mirror the study: Service Experience (service quality, app usability,
trust/security, perceived value, satisfaction) and Customer Behaviour
(usage frequency, tenure, complaints, support contacts, product holding).
Replace data/customers.csv with your real survey data (same column names)
to reuse the whole pipeline.
"""
import numpy as np
import pandas as pd
from pathlib import Path


def generate(n=5000, seed=42):
    rng = np.random.default_rng(seed)
    likert = lambda mu, sd: np.clip(np.round(rng.normal(mu, sd, n)), 1, 5)

    service_quality = likert(3.6, 0.9)
    app_usability = np.clip(np.round(0.5 * service_quality + rng.normal(1.8, 0.8, n)), 1, 5)
    trust_security = np.clip(np.round(0.4 * service_quality + rng.normal(2.1, 0.9, n)), 1, 5)
    perceived_value = likert(3.4, 1.0)
    satisfaction = np.clip(np.round(
        0.3 * service_quality + 0.25 * app_usability + 0.2 * trust_security
        + 0.2 * perceived_value + rng.normal(0.4, 0.5, n)), 1, 5)

    tenure_months = rng.integers(1, 120, n)
    logins_per_month = np.clip(rng.poisson(14, n) + (app_usability - 3) * 3, 0, None).astype(int)
    transactions_per_month = np.clip(rng.poisson(18, n) + (satisfaction - 3) * 3, 0, None).astype(int)
    complaints_12m = rng.poisson(np.clip(1.6 - 0.3 * service_quality, 0.05, None) + 0.3)
    support_contacts_12m = complaints_12m + rng.poisson(1.2, n)
    products_held = rng.integers(1, 6, n)
    age = rng.integers(18, 72, n)
    uses_competitor_app = rng.binomial(1, 0.25, n)
    fee_sensitivity = likert(3.0, 1.1)

    logit = (
        -0.9 * (satisfaction - 3) - 0.5 * (service_quality - 3) - 0.4 * (app_usability - 3)
        - 0.5 * (trust_security - 3) - 0.3 * (perceived_value - 3)
        + 0.35 * complaints_12m + 0.08 * support_contacts_12m
        - 0.02 * tenure_months - 0.04 * logins_per_month - 0.02 * transactions_per_month
        - 0.25 * products_held + 0.9 * uses_competitor_app + 0.25 * (fee_sensitivity - 3)
        - 0.01 * (age - 40) + 1.2
    )
    churn_intention = rng.binomial(1, 1 / (1 + np.exp(-logit)))

    return pd.DataFrame({
        "age": age, "tenure_months": tenure_months, "products_held": products_held,
        "logins_per_month": logins_per_month, "transactions_per_month": transactions_per_month,
        "complaints_12m": complaints_12m, "support_contacts_12m": support_contacts_12m,
        "uses_competitor_app": uses_competitor_app, "fee_sensitivity": fee_sensitivity.astype(int),
        "service_quality": service_quality.astype(int), "app_usability": app_usability.astype(int),
        "trust_security": trust_security.astype(int), "perceived_value": perceived_value.astype(int),
        "satisfaction": satisfaction.astype(int), "churn_intention": churn_intention,
    })


if __name__ == "__main__":
    out = Path(__file__).resolve().parents[1] / "data" / "customers.csv"
    df = generate()
    df.to_csv(out, index=False)
    print(f"Wrote {len(df)} rows -> {out}  (churn rate {df.churn_intention.mean():.1%})")
