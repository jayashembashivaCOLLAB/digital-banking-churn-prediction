import json
SCALE=["Strongly disagree","Disagree","Neutral","Agree","Strongly agree"]
Q={"scale":SCALE,
"demo":[
 ("age_group","Age group",["18-24","25-34","35-44","45-54","55 and above"]),
 ("gender","Gender",["Male","Female","Prefer not to say"]),
 ("occupation","Occupation",["Student","Salaried employee","Self-employed / business","Homemaker","Retired / other"]),
 ("annual_income","Annual household income",["Below 2.5 lakh","2.5-5 lakh","5-10 lakh","Above 10 lakh"]),
 ("primary_bank_type","Type of bank where you hold your primary account",["Public sector bank","Private sector bank","Small finance / neo bank"]),
 ("digital_banking_experience","How long have you used digital banking (mobile app / net banking)?",["Less than 1 year","1-3 years","3-5 years","More than 5 years"])],
"behav":[
 ("logins_per_month","On average, how many times do you log in to your main bank's app/net banking in a month? (enter a number)","number"),
 ("transactions_per_month","On average, how many digital transactions (UPI, transfers, bill payments) do you make in a month? (enter a number)","number"),
 ("complaints_12m","How many complaints or service issues did you raise with your bank about digital services in the last 12 months? (0 if none)","number"),
 ("banking_apps_used","How many different banking apps do you actively use?",["1","2","3","4 or more"]),
 ("uses_competitor_app","Do you also actively use another bank's or a neo-bank's app for regular banking?",["Yes","No"])],
"constructs":[
 {"code":"SQ","name":"Digital Service Quality","source":"Adapted from Parasuraman et al. (2005) E-S-QUAL; Zeithaml et al. (2002)","items":[
  "My bank's digital banking services are reliable and work as promised.",
  "Transactions on my bank's app/net banking are processed accurately and on time.",
  "My bank responds promptly when I need help through digital channels.",
  "My bank's customer support resolves my digital banking problems effectively."]},
 {"code":"AU","name":"App Usability","source":"Adapted from Davis (1989); Venkatesh et al. (2003)","items":[
  "My bank's app is easy to learn and use.",
  "It is simple to find the features I need in the app.",
  "The app's design and layout are clear and well organised.",
  "I can complete banking tasks quickly using the app."]},
 {"code":"TS","name":"Trust and Security","source":"Adapted from Gefen et al. (2003); Parasuraman et al. (2005)","items":[
  "I feel safe when making transactions through my bank's digital channels.",
  "I trust my bank to protect my personal and financial data.",
  "My bank provides adequate security features (e.g., OTP, biometric login, alerts).",
  "I believe my bank would handle an unauthorised transaction fairly and promptly."]},
 {"code":"PV","name":"Perceived Value","source":"Adapted from Zeithaml (1988); Sweeney & Soutar (2001)","items":[
  "The benefits of my bank's digital services are worth the charges I pay.",
  "Compared with other banks, my bank offers good value for its digital services.",
  "Digital banking with my bank saves me time and effort."]},
 {"code":"CS","name":"Customer Satisfaction","source":"Adapted from Oliver (1980); Bhattacherjee (2001)","items":[
  "Overall, I am satisfied with my bank's digital banking services.",
  "My bank's digital services meet my expectations.",
  "I am pleased with my decision to use digital banking with this bank.",
  "My experience with this bank's digital services has been better than I expected."]},
 {"code":"SC","name":"Switching Cost","source":"Adapted from Jones et al. (2000)","items":[
  "Moving my banking to another bank would take a lot of time and effort.",
  "I would lose benefits (rewards, linked auto-pay, UPI handle, etc.) if I switched banks.",
  "It would be inconvenient to update all my linked payments and mandates if I switched."]},
 {"code":"CI","name":"Churn Intention","source":"Adapted from Zeithaml et al. (1996); Bansal et al. (2005)","items":[
  "I am considering switching to another bank's digital services in the next six months.",
  "I would switch if another bank offered better digital banking services.",
  "I am likely to reduce my use of my bank's digital channels in the near future.",
  "I intend to stop using my main account/app with this bank."]}]}
json.dump(Q,open("form/questionnaire.json","w"),indent=1)
# Google Apps Script that builds the form
def js(s): return json.dumps(s)
g=["// Paste into https://script.google.com (New project), press Run > createChurnForm, authorise, then open the form link printed in the log.",
"function createChurnForm(){",
" var f=FormApp.create('Customer Churn Intention in Digital Banking Services - Survey');",
" f.setDescription('Academic survey for an MBA capstone project (Saveetha School of Management). Takes about 6 minutes. Participation is voluntary and anonymous. Please do NOT enter account numbers, passwords, OTPs or any sensitive financial details.');",
" f.setCollectEmail(false).setLimitOneResponsePerUser(false).setShowLinkToRespondAgain(false).setProgressBar(true);",
" var s0=f.addCheckboxItem().setTitle('Informed consent').setRequired(true).setChoiceValues(['I am 18 years or older, I have read the information above, and I voluntarily agree to take part. I understand my responses are anonymous and used only for academic research.']);",
" var scr=f.addMultipleChoiceItem().setTitle('Do you use mobile banking, net banking or a bank app at least once a month?').setRequired(true);",
" var p1=f.addPageBreakItem().setTitle('Section A - About you');",
" scr.setChoices([scr.createChoice('Yes',p1),scr.createChoice('No',FormApp.PageNavigationType.SUBMIT)]);"]
for k,t,o in Q["demo"]:
    g.append(f" f.addMultipleChoiceItem().setTitle({js(t)}).setRequired(true).setChoiceValues({js(o)});")
g.append(" f.addPageBreakItem().setTitle('Section B - Your digital banking behaviour');")
for k,t,o in Q["behav"]:
    if o=="number":
        g.append(f" f.addTextItem().setTitle({js(t)}).setRequired(true).setValidation(FormApp.createTextValidation().requireNumberBetween(0,500).setHelpText('Enter a whole number').build());")
    else:
        g.append(f" f.addMultipleChoiceItem().setTitle({js(t)}).setRequired(true).setChoiceValues({js(o)});")
g.append(" f.addPageBreakItem().setTitle('Section C - Your experience with your main bank\\'s digital services').setHelpText('Think of the bank where you hold your primary account. Rate each statement: 1 = Strongly disagree ... 5 = Strongly agree.');")
for c in Q["constructs"]:
    g.append(f" var grid_{c['code']}=f.addGridItem().setTitle({js(c['name'])}).setRequired(true).setRows({js(c['items'])}).setColumns({js(SCALE)});")
g+=[" f.setConfirmationMessage('Thank you! Your response has been recorded.');",
" Logger.log('Edit URL: '+f.getEditUrl()); Logger.log('Share this link with respondents: '+f.getPublishedUrl());",
"}"]
open("form/create_google_form.gs","w").write("\n".join(g))
# data dictionary
dd=[("respondent_id","Serial number"),("consent","Informed consent given")]+[(k,t) for k,t,_ in Q["demo"]]+[(k,t.split(" (")[0]) for k,t,_ in Q["behav"]]
for c in Q["constructs"]:
    for i,t in enumerate(c["items"],1): dd.append((f"{c['code']}{i}",f"{c['name']}: {t}"))
import csv; w=csv.writer(open("data/data_dictionary.csv","w",newline="")); w.writerow(["column","description"]); w.writerows(dd)
print(len(dd),"columns documented")
