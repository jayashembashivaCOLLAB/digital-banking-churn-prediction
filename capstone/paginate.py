import subprocess, json, re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def build():
    subprocess.run(["node","report.js"],check=True)
    subprocess.run(["soffice","--headless","--convert-to","pdf","Capstone_Report.docx"],check=True,capture_output=True)
def texts():
    t=subprocess.run(["pdftotext","-layout","Capstone_Report.pdf","-"],capture_output=True,text=True).stdout
    return [re.sub(r"\s+"," ",p).upper() for p in t.split("\f")]
if os.path.exists("pages.json"): os.remove("pages.json")
build()
for it in range(2):
    P=texts(); e=json.load(open("entries.json"))
    start=max(i for i,p in enumerate(P,1) if "CHAPTER 1: INTRODUCTION" in p)
    off=start-1; pages={}
    for k in ("toc","tables","figures"):
        for x in e[k]:
            key=x.get("key"); txt=re.sub(r"\s+"," ",x["text"]).upper()
            hits=[i for i,p in enumerate(P,1) if txt in p and i>=start]
            if hits: pages[key]=hits[-1]-off
            else: print("NOT FOUND:",x["text"])
    json.dump(pages,open("pages.json","w")); build()
print("pdf pages",len(texts())-1,"main starts at pdf page",start)
