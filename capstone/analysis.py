import json, numpy as np, pandas as pd, matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt, statsmodels.api as sm
from statsmodels.stats.outliers_influence import variance_inflation_factor as VIF
from scipy import stats
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import roc_auc_score, RocCurveDisplay, accuracy_score, precision_score, recall_score, f1_score
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.inspection import permutation_importance
plt.rcParams.update({"font.size":9,"axes.spines.top":False,"axes.spines.right":False,"figure.dpi":150})
C="#1f4e79"; C2="#c2410c"
df=pd.read_csv("data/survey_responses.csv"); R={"n":len(df)}
cons={"SQ":4,"AU":4,"TS":4,"PV":3,"CS":4,"SC":3,"CI":4}
names={"SQ":"Service Quality","AU":"App Usability","TS":"Trust & Security","PV":"Perceived Value","CS":"Satisfaction","SC":"Switching Cost","CI":"Churn Intention"}
def alpha(X):
    k=X.shape[1]; return k/(k-1)*(1-X.var(ddof=1).sum()/X.sum(axis=1).var(ddof=1))
R["alpha"]={};R["desc"]={}
for c,k in cons.items():
    cols=[f"{c}{i}" for i in range(1,k+1)]; df[c]=df[cols].mean(axis=1)
    R["alpha"][c]=round(alpha(df[cols]),3)
    R["desc"][c]=[round(df[c].mean(),2),round(df[c].std(),2),round(df[c].min(),2),round(df[c].max(),2)]
# demographics
R["demo"]={c:df[c].value_counts().to_dict() for c in ["age_group","gender","occupation","annual_income","primary_bank_type","digital_banking_experience","uses_competitor_app"]}
R["behav"]={c:[round(df[c].mean(),2),round(df[c].std(),2)] for c in ["logins_per_month","transactions_per_month","complaints_12m","banking_apps_used"]}
# churn category
df["churn_cat"]=pd.cut(df["CI"],[0,2.4,3.4,5.01],labels=["Low","Moderate","High"],right=False)
R["churn_cat"]=df["churn_cat"].value_counts().reindex(["Low","Moderate","High"]).to_dict()
# correlations
cm=df[list(cons)].corr(); R["corr"]=cm.round(3).to_dict()
cp={}
for a in cons:
    cp[a]={b:round(stats.pearsonr(df[a],df[b])[1],4) for b in cons}
R["corr_p"]=cp
# H1-H4: regression of CS on SQ,AU,TS,PV
def ols(y,xs,extra=None):
    X=sm.add_constant(df[xs]);m=sm.OLS(df[y],X).fit()
    return {"r2":round(m.rsquared,3),"adj":round(m.rsquared_adj,3),"F":round(m.fvalue,2),"Fp":float(m.f_pvalue),
      "coef":{k:[round(m.params[k],3),round(m.bse[k],3),round(m.tvalues[k],2),float(m.pvalues[k])] for k in m.params.index},
      "std":{k:round(m.params[k]*df[k].std()/df[y].std(),3) for k in xs}}
R["reg1"]=ols("CS",["SQ","AU","TS","PV"])
R["reg2"]=ols("CI",["CS","TS","SC","SQ","AU","PV"])
vif=pd.Series({c:VIF(sm.add_constant(df[["CS","TS","SC","SQ","AU","PV"]]).values,i+1) for i,c in enumerate(["CS","TS","SC","SQ","AU","PV"])})
R["vif"]=vif.round(2).to_dict()
# behaviour correlations with CI
R["beh_corr"]={c:[round(stats.pearsonr(df[c],df["CI"])[0],3),float(stats.pearsonr(df[c],df["CI"])[1])] for c in ["logins_per_month","transactions_per_month","complaints_12m","banking_apps_used"]}
# tests
g=[df.loc[df.gender==x,"CI"] for x in ["Male","Female"]]
t,p=stats.ttest_ind(*g,equal_var=False); R["ttest"]={"male":[round(g[0].mean(),2),round(g[0].std(),2),len(g[0])],"female":[round(g[1].mean(),2),round(g[1].std(),2),len(g[1])],"t":round(t,3),"p":float(p)}
ag=[x["CI"].values for _,x in df.groupby("age_group")]
F,p=stats.f_oneway(*ag); R["anova_age"]={"F":round(F,3),"p":float(p),"means":df.groupby("age_group")["CI"].agg(["mean","std","count"]).round(2).to_dict("index")}
bg=[x["CI"].values for _,x in df.groupby("primary_bank_type")]
F,p=stats.f_oneway(*bg); R["anova_bank"]={"F":round(F,3),"p":float(p),"means":df.groupby("primary_bank_type")["CI"].agg(["mean","std","count"]).round(2).to_dict("index")}
ct=pd.crosstab(df["primary_bank_type"],df["churn_cat"])[["Low","Moderate","High"]]
chi,p,dof,_=stats.chi2_contingency(ct); R["chi_bank"]={"chi2":round(chi,3),"p":float(p),"dof":int(dof),"table":ct.to_dict("index"),"V":round(float(np.sqrt(chi/(ct.values.sum()*(min(ct.shape)-1)))),3)}
ct2=pd.crosstab(df["uses_competitor_app"],df["churn_cat"])[["Low","Moderate","High"]]
chi,p,dof,_=stats.chi2_contingency(ct2); R["chi_comp"]={"chi2":round(chi,3),"p":float(p),"dof":int(dof),"table":ct2.to_dict("index")}
tt=stats.ttest_ind(df.loc[df.uses_competitor_app=="Yes","CI"],df.loc[df.uses_competitor_app=="No","CI"],equal_var=False)
R["ttest_comp"]={"yes":round(df.loc[df.uses_competitor_app=="Yes","CI"].mean(),2),"no":round(df.loc[df.uses_competitor_app=="No","CI"].mean(),2),"t":round(tt.statistic,3),"p":float(tt.pvalue)}
# prediction (binary high intention: CI>=3.0)
df["y"]=(df["CI"]>=3.0).astype(int); R["pos_rate"]=round(df.y.mean(),3)
feat=["SQ","AU","TS","PV","CS","SC","logins_per_month","transactions_per_month","complaints_12m","banking_apps_used"]
X=df[feat].copy(); X["uses_competitor_app"]=(df.uses_competitor_app=="Yes").astype(int)
# leave CS-based leakage out of the story: CI items are the outcome, predictors exclude CI
Xtr,Xte,ytr,yte=train_test_split(X,df.y,test_size=.25,stratify=df.y,random_state=42)
mods={"Logistic Regression":make_pipeline(StandardScaler(),LogisticRegression(max_iter=1000,class_weight="balanced")),
      "Random Forest":RandomForestClassifier(300,min_samples_leaf=3,class_weight="balanced",random_state=42)}
R["ml"]={}; fit={}
fig,ax=plt.subplots(figsize=(4.2,3.6))
for k,m in mods.items():
    m.fit(Xtr,ytr); pr=m.predict_proba(Xte)[:,1]; pd_=m.predict(Xte)
    cv=cross_val_score(m,X,df.y,cv=5,scoring="roc_auc")
    R["ml"][k]={"acc":round(accuracy_score(yte,pd_),3),"prec":round(precision_score(yte,pd_),3),"rec":round(recall_score(yte,pd_),3),"f1":round(f1_score(yte,pd_),3),"auc":round(roc_auc_score(yte,pr),3),"cv_auc":round(cv.mean(),3),"cv_sd":round(cv.std(),3)}
    RocCurveDisplay.from_estimator(m,Xte,yte,name=k,ax=ax); fit[k]=m
ax.plot([0,1],[0,1],"k--",lw=.7); ax.set_title("ROC curves (hold-out set)"); fig.tight_layout(); fig.savefig("figures/roc.png"); plt.close()
best=max(R["ml"],key=lambda k:R["ml"][k]["auc"]); R["ml_best"]=best
pi=permutation_importance(fit[best],Xte,yte,scoring="roc_auc",n_repeats=30,random_state=1)
imp=pd.Series(pi.importances_mean,index=X.columns).sort_values(); R["imp"]=imp.sort_values(ascending=False).round(3).to_dict()
# figures
def bar(s,t,f,color=C,h=False):
    fig,ax=plt.subplots(figsize=(4.4,3)); (s.plot.barh if h else s.plot.bar)(ax=ax,color=color); ax.set_title(t)
    for p_ in ax.patches:
        (ax.annotate(f"{p_.get_width():.0f}",(p_.get_width(),p_.get_y()+p_.get_height()/2),xytext=(3,0),textcoords="offset points",va="center") if h else ax.annotate(f"{p_.get_height():.0f}",(p_.get_x()+p_.get_width()/2,p_.get_height()),xytext=(0,2),textcoords="offset points",ha="center"))
    ax.set_xlabel("");ax.set_ylabel("Respondents"if not h else"");plt.xticks(rotation=0 if h else 25,ha="center" if h else "right");fig.tight_layout();fig.savefig(f"figures/{f}.png");plt.close()
bar(df.age_group.value_counts().reindex(["18-24","25-34","35-44","45-54","55 and above"]),"Age group","age")
bar(df.primary_bank_type.value_counts(),"Primary bank type","bank")
bar(df.occupation.value_counts(),"Occupation","occ",h=True)
bar(df.annual_income.value_counts().reindex(["Below 2.5 lakh","2.5-5 lakh","5-10 lakh","Above 10 lakh"]),"Annual income","inc")
fig,ax=plt.subplots(figsize=(4.4,3)); order=list(cons); m_=[df[c].mean() for c in order]
ax.bar([names[c] for c in order],m_,color=C); ax.set_ylim(1,5); ax.set_title("Mean construct scores (1-5)"); plt.xticks(rotation=35,ha="right")
for i,v in enumerate(m_): ax.text(i,v+.05,f"{v:.2f}",ha="center")
fig.tight_layout(); fig.savefig("figures/means.png"); plt.close()
fig,ax=plt.subplots(figsize=(4.8,3.9)); im=ax.imshow(cm.values,cmap="RdBu_r",vmin=-1,vmax=1)
ax.set_xticks(range(7));ax.set_yticks(range(7));ax.set_xticklabels([names[c] for c in cm],rotation=40,ha="right");ax.set_yticklabels([names[c] for c in cm])
for i in range(7):
    for j in range(7): ax.text(j,i,f"{cm.values[i,j]:.2f}",ha="center",va="center",fontsize=7)
fig.colorbar(im,ax=ax,shrink=.8); ax.set_title("Pearson correlation matrix"); fig.tight_layout(); fig.savefig("figures/corr.png"); plt.close()
fig,ax=plt.subplots(figsize=(4.4,3)); cc=df.churn_cat.value_counts().reindex(["Low","Moderate","High"])
ax.pie(cc,labels=[f"{k} ({v}, {v/len(df):.0%})" for k,v in cc.items()],colors=["#6b9e78",C,C2],startangle=90,wedgeprops={"width":.45}); ax.set_title("Churn intention category"); fig.tight_layout(); fig.savefig("figures/churncat.png"); plt.close()
fig,ax=plt.subplots(figsize=(4.8,3.2)); imp.plot.barh(ax=ax,color=C); ax.set_title(f"Permutation importance ({best})"); ax.set_xlabel("Drop in AUC"); fig.tight_layout(); fig.savefig("figures/importance.png"); plt.close()
fig,ax=plt.subplots(figsize=(4.4,3)); r2=R["reg2"]["std"]; s=pd.Series(r2).sort_values(); ax.barh([names[k] for k in s.index],s.values,color=[C2 if v>0 else C for v in s.values]); ax.axvline(0,color="k",lw=.7); ax.set_title("Standardised beta: Churn Intention"); fig.tight_layout(); fig.savefig("figures/beta.png"); plt.close()
json.dump(R,open("results.json","w"),indent=1,default=str)
print(json.dumps({k:R[k] for k in ["alpha","desc","reg1","reg2","ttest","anova_age","chi_bank","ml","churn_cat","imp"]},indent=1,default=str)[:5000])
