import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch
plt.rcParams["font.family"]="DejaVu Serif"
fig,ax=plt.subplots(figsize=(5.7,4.0)); ax.set_xlim(0,100); ax.set_ylim(0,67); ax.axis("off")
NAVY="#1f4e79"; ORG="#c2410c"; GRY="#555555"
def box(x,y,w,h,t,fc="white",ec=NAVY,tc="black",ls="-",fs=7.0,bold=False):
    ax.add_patch(FancyBboxPatch((x,y),w,h,boxstyle="round,pad=0.25,rounding_size=1.2",fc=fc,ec=ec,lw=1.3,ls=ls))
    ax.text(x+w/2,y+h/2,t,ha="center",va="center",fontsize=fs,color=tc,fontweight="bold" if bold else "normal",linespacing=1.25)
def arrow(p,q,label,color=NAVY,ls="-",dx=0,dy=0,rad=0.0):
    ax.add_patch(FancyArrowPatch(p,q,arrowstyle="-|>",mutation_scale=10,lw=1.2,color=color,ls=ls,connectionstyle=f"arc3,rad={rad}"))
    ax.text((p[0]+q[0])/2+dx,(p[1]+q[1])/2+dy,label,fontsize=7,fontweight="bold",color=color,ha="center",va="center",bbox=dict(fc="white",ec="none",pad=0.8))
ax.text(50,64.5,"Service experience (independent variables)",ha="center",fontsize=7.6,style="italic",color=GRY)
ys=[50,36,22,8]
for y,t in zip(ys,["Service Quality\n(SQ)","App Usability\n(AU)","Trust & Security\n(TS)","Perceived Value\n(PV)"]): box(1,y,20,10,t)
box(36,29,18,12,"Customer\nSatisfaction\n(CS)",fc="#eaf1f8",bold=True)
box(76,29,22,12,"Churn\nIntention\n(CI)",fc="#fdeee4",ec=ORG,bold=True)
for y,h in zip(ys,["H1 (+)","H2 (+)","H3 (+)","H4 (+)"]): arrow((21.5,y+5),(35.7,35 +(y-29)/9*1.2 if False else 35),h,dx=-1,dy=(y+5-35)*0.0)
arrow((54.3,35),(75.7,35),"H5 (-)",color=ORG,dy=2.6)
arrow((21.5,27),(75.7,31.2),"",color=ORG)
ax.text(66,27.3,"H6 (-): direct effect",fontsize=7,fontweight="bold",color=ORG,ha="center",bbox=dict(fc="white",ec="none",pad=0.8))
box(60,52,23,9,"Switching Cost (SC)",ls="-")
arrow((71.5,51.7),(84,41.3),"H7 (-)",color=ORG,dx=5.5,dy=1)
box(36,52,22,9,"Complaints raised\n(behaviour)",ec=ORG,ls="--")
ax.add_patch(FancyArrowPatch((47,51.7),(79,41.4),arrowstyle="-|>",mutation_scale=10,lw=1.2,color=ORG,ls="--",connectionstyle="arc3,rad=0.0"))
ax.text(61.5,48.6,"H8 (+)",fontsize=7,fontweight="bold",color=ORG,ha="center",bbox=dict(fc="white",ec="none",pad=0.8))
box(60,8,38,9,"Demographics: age (H9), gender (H10),\nbank type (H11)  [tests of difference]",ec=GRY,ls="--",fs=6.0)
arrow((87,17.3),(87,28.7),"",color=GRY,ls="--")
box(3,0.8,46,5.6,"All experience + behaviour variables\n-> churn prediction model (ML)",ec=NAVY,fs=6.0)
ax.text(53,3.6,"Solid = regression path; dashed = correlation /\ndifference test.",fontsize=5.8,color=GRY,va="center")
fig.tight_layout(pad=0.4); fig.savefig("figures/framework.png",dpi=150)
