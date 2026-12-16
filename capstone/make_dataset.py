"""Create a SIMULATED survey dataset (n=150) shaped like the Google Form export.
It is a placeholder for pipeline testing. Replace data/survey_responses.csv with real form
responses (same columns) and re-run analysis.py + build_report.js to regenerate everything."""
import numpy as np, pandas as pd
rng=np.random.default_rng(2026); n=150
z=lambda:rng.normal(0,1,n)
SQ=z(); AU=0.45*SQ+np.sqrt(1-.45**2)*z(); TS=0.40*SQ+np.sqrt(1-.4**2)*z(); PV=0.35*SQ+np.sqrt(1-.35**2)*z()
CS=0.30*SQ+0.28*AU+0.22*TS+0.22*PV+0.55*z()
SC=z()
CI=-0.55*CS-0.12*TS-0.10*SC+0.30*z()
def items(lat,k,mu=3.5,load=.85,sd=.55):
    return {i:np.clip(np.round(mu+load*lat/np.std(lat)*.9+rng.normal(0,sd,n)),1,5).astype(int) for i in range(k)}
d={}
for name,lat,k,mu in [("SQ",SQ,4,3.7),("AU",AU,4,3.8),("TS",TS,4,3.6),("PV",PV,3,3.4),("CS",CS,4,3.6),("SC",SC,3,3.1),("CI",CI,4,2.6)]:
    for i,v in items(lat,k,mu).items(): d[f"{name}{i+1}"]=v
q=pd.DataFrame(d)
age=rng.choice(["18-24","25-34","35-44","45-54","55 and above"],n,p=[.34,.34,.16,.10,.06])
gender=rng.choice(["Male","Female","Prefer not to say"],n,p=[.5,.47,.03])
occ=rng.choice(["Student","Salaried employee","Self-employed / business","Homemaker","Retired / other"],n,p=[.33,.38,.17,.07,.05])
inc=rng.choice(["Below 2.5 lakh","2.5-5 lakh","5-10 lakh","Above 10 lakh"],n,p=[.28,.30,.27,.15])
bank=rng.choice(["Public sector bank","Private sector bank","Small finance / neo bank"],n,p=[.34,.52,.14])
yrs=rng.choice(["Less than 1 year","1-3 years","3-5 years","More than 5 years"],n,p=[.1,.3,.32,.28])
logins=np.clip(np.round(14+3*AU+rng.normal(0,6,n)),1,60).astype(int)
txn=np.clip(np.round(18+3*CS+rng.normal(0,8,n)),1,90).astype(int)
comp=np.clip(rng.poisson(np.exp(0.25-0.35*SQ)),0,6)
apps=rng.choice([1,2,3,4],n,p=[.25,.38,.25,.12])
comp_app=(rng.random(n)<1/(1+np.exp(-(-1.1-0.5*CS+0.3*(apps-2))))).astype(int)
out=pd.DataFrame({"respondent_id":np.arange(1,n+1),"consent":"Yes","age_group":age,"gender":gender,"occupation":occ,"annual_income":inc,
 "primary_bank_type":bank,"digital_banking_experience":yrs,"logins_per_month":logins,"transactions_per_month":txn,
 "complaints_12m":comp,"banking_apps_used":apps,"uses_competitor_app":np.where(comp_app==1,"Yes","No")})
out=pd.concat([out,q],axis=1)
out.to_csv("data/survey_responses.csv",index=False); print(out.shape)
