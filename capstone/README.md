# Capstone: Predicting Customer Churn Intention in Digital Banking Services

MBA capstone (FinTech Application in Finance, ME0100702) - JAYASHEMBA S, 122501064.

## Files
- `form/create_google_form.gs` - Google Apps Script that builds the survey form (consent, screening, profile, behaviour, 26 Likert items)
- `form/questionnaire.json` - questionnaire source used by the script and the report
- `data/survey_responses.csv` - **SIMULATED placeholder** dataset (150 rows) with the exact Google Form export columns
- `data/data_dictionary.csv` - column definitions
- `analysis.py` - reliability, descriptives, correlation, regression, ANOVA/t/chi-square, churn models, figures
- `report.js`, `lib.js`, `paginate.py` - generate `Capstone_Report.docx` and PDF from the results
- `Capstone_Report.docx` / `.pdf` - the report

## Use REAL data (required before submission)
1. Open script.google.com, paste `form/create_google_form.gs`, run `createChurnForm`, share the form link (collect 100+ responses).
2. In the form's Responses tab, link to a Sheet, then rename columns to match `data/data_dictionary.csv` (Likert answers as 1-5, behaviour counts as numbers) and save as `data/survey_responses.csv`. Each Likert row of the grid becomes one column (SQ1...CI4).
3. Put the word `REAL` in `data/DATA_STATUS.txt` (removes the draft banners).
4. Run:
```bash
pip install pandas numpy scipy statsmodels scikit-learn matplotlib
python3 analysis.py && python3 paginate.py
```
5. Re-read the interpretation paragraphs in Sections 4.9, 5.1, 5.2 and the Abstract: some wording reflects the simulated results and must match your real findings.
