const L = require("./lib.js");
const { D, fs, FONT, W, R, Q, SIM, NAMES, entries, fmtP, f2, f3, sig, sup, tr, para, B, I, paras, bullets, chapter, h2, h3, frontHead, cell, table, fig, figRow, tocLine, listLine, borders } = L;
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType, Footer, PageNumber, NumberFormat, LevelFormat, ImageRun, BorderStyle, PageBreak, HeadingLevel, TableOfContents } = D;

const n = R.n, r1 = R.reg1, r2 = R.reg2, d = R.desc, al = R.alpha;
const pc = (x) => ((100 * x) / n).toFixed(1) + "%";
const topKey = (o) => Object.keys(o).sort((a, b) => Math.abs(o[b]) - Math.abs(o[a]))[0];
const topCS = topKey(r1.std);
const sigCI = Object.keys(r2.std).filter((k) => sig(r2.coef[k][3]));
const hi = R.churn_cat.High, mo = R.churn_cat.Moderate, lo = R.churn_cat.Low;
const REPO = "https://github.com/jayashembashivaCOLLAB/digital-banking-churn-prediction";
const ml = R.ml[R.ml_best];
const corrCI = R.corr.CI;
const H = [
  ["H1", "Service quality has a positive effect on satisfaction", r1.coef.SQ[3], r1.coef.SQ[0] > 0, `β = ${f3(r1.std.SQ)}`],
  ["H2", "App usability has a positive effect on satisfaction", r1.coef.AU[3], r1.coef.AU[0] > 0, `β = ${f3(r1.std.AU)}`],
  ["H3", "Trust and security have a positive effect on satisfaction", r1.coef.TS[3], r1.coef.TS[0] > 0, `β = ${f3(r1.std.TS)}`],
  ["H4", "Perceived value has a positive effect on satisfaction", r1.coef.PV[3], r1.coef.PV[0] > 0, `β = ${f3(r1.std.PV)}`],
  ["H5", "Satisfaction has a negative effect on churn intention", r2.coef.CS[3], r2.coef.CS[0] < 0, `β = ${f3(r2.std.CS)}`],
  ["H6", "Trust and security have a negative effect on churn intention", r2.coef.TS[3], r2.coef.TS[0] < 0, `β = ${f3(r2.std.TS)}`],
  ["H7", "Switching cost has a negative effect on churn intention", r2.coef.SC[3], r2.coef.SC[0] < 0, `β = ${f3(r2.std.SC)}`],
  ["H8", "Complaints raised are positively related to churn intention", R.beh_corr.complaints_12m[1], R.beh_corr.complaints_12m[0] > 0, `r = ${f3(R.beh_corr.complaints_12m[0])}`],
  ["H9", "Churn intention differs across age groups", R.anova_age.p, true, `F = ${f2(R.anova_age.F)}`],
  ["H10", "Churn intention differs between male and female customers", R.ttest.p, true, `t = ${f2(R.ttest.t)}`],
  ["H11", "Churn-intention category is associated with type of bank", R.chi_bank.p, true, `χ² = ${f2(R.chi_bank.chi2)}`],
];
const dec = (h) => (h[2] < 0.05 && h[3] ? "Supported" : "Not supported");

const M = []; // main body
const push = (...a) => a.flat().forEach((x) => M.push(x));

// ---------------- CHAPTER 1 ----------------
push(chapter("Chapter 1", "Introduction", "ch1"));
push(h2("1.1 Background of the Study"));
push(paras([
  "Digital banking has moved from being an optional convenience to the default way in which most Indians interact with their bank. The journey began with internet banking and ATMs in the late 1990s and early 2000s, accelerated with mobile banking and the Immediate Payment Service (IMPS) in the 2010s, and was transformed by the Unified Payments Interface (UPI), launched by the National Payments Corporation of India (NPCI) in April 2016. UPI processed more than 24,162 crore transactions worth roughly ₹314 lakh crore in 2025-26 and now accounts for about 84% of India's digital payments by volume (Business Standard, 2026; Business Today, 2026). Alongside payments, banks have moved account opening, Know Your Customer (KYC) checks, loans, cards and investments onto apps, and the Reserve Bank of India (RBI) has encouraged the shift through Digital Banking Units, payment-security rules and a customer-protection framework.",
  "Within the wider FinTech ecosystem, digital banking sits at the meeting point of three groups: incumbent banks (public sector, private sector and small finance banks), FinTech start-ups and payment apps (such as PhonePe, Google Pay and Paytm), and regulators and infrastructure providers (RBI, NPCI, the Account Aggregator network and credit bureaus). Collaboration between banks and FinTech firms is now the norm rather than the exception: banks act as sponsor and issuing banks for UPI apps, partner with start-ups for lending, card and wealth products through APIs, and share data with consent through the Account Aggregator framework. The result is a market in which a customer can open an account, move salary, pay bills and borrow without visiting a branch.",
]));
push(h2("1.2 Industry Profile: Digital Banking in India"));
push(paras([
  "Public sector banks provide scale and reach, with large rural and semi-urban customer bases and flagship apps such as SBI YONO. Private sector banks (for example HDFC Bank, ICICI Bank and Axis Bank) compete aggressively on app experience, speed and cross-selling, while small finance banks and neo-banks target younger, app-first customers with low-friction onboarding and tailored products. Payment apps built on UPI have added a further layer: customers can link accounts from several banks and shift their everyday spending to whichever app is most convenient, which weakens the traditional lock-in of a single bank relationship.",
  "Growth has brought friction. RBI's Integrated Ombudsman Scheme annual report recorded 13.34 lakh complaints in 2024-25, an increase of 13.55% over the previous year, with online filing now the dominant route (RBI, 2025a). Later reporting indicates that failed digital transactions and delayed refunds remain a leading source of grievance (Moneylife Digital Team, 2026). Fraud and cyber-security incidents have kept pace with adoption. When service falls short, switching an app or a primary account costs customers very little, which makes retention a strategic issue for banks. This study therefore focuses on customers' intention to leave, treated as an early warning of actual attrition.",
]));
push(h2("1.3 Problem Statement"));
push(paras([
  "Acquiring a digital customer is expensive, while losing one is easy. Customers can install a rival app in minutes, open a zero-balance account the same day and route their UPI payments elsewhere. Yet many banks still track churn only after balances fall or accounts close, by which time the relationship is difficult to recover. Existing studies in India have largely examined adoption and continuance of digital banking; fewer have combined customers' service experience (quality, usability, trust, value and satisfaction) with observable behaviour (usage, complaints, competing apps) to predict who intends to leave. The research problem is therefore: which aspects of service experience and customer behaviour explain, and help predict, churn intention among digital banking customers in India, and what should banks and regulators do about them?",
]));
push(h2("1.4 Need and Significance of the Study"));
push(bullets([
  "For banks: identifies which experience factors give the largest reduction in churn intention per rupee invested, and supports an early-warning scoring model.",
  "For FinTech firms and bank-FinTech partnerships: shows which service attributes customers value when choosing between apps.",
  "For regulators: links customer trust, security and grievance redress to the stability of customer relationships, supporting evidence-based consumer-protection policy.",
  "For society: links to SDG 8 (Target 8.10, access to financial services) and SDG 9 (resilient digital financial infrastructure), since reliable and trusted services help keep customers inside the formal financial system.",
]));
push(h2("1.5 Research Questions"));
push(para("The study is guided by four questions. First, how do customers rate the service quality, usability, security and value of their bank's digital services? Second, how strongly do these perceptions influence satisfaction, and how strongly do satisfaction, trust and switching costs influence the intention to leave? Third, do age, gender and the type of bank make a difference to churn intention? Fourth, can a simple model built on experience and behaviour variables identify customers who are at risk, and what does using such a model mean for compliance with Indian regulation?"));
push(h2("1.6 Organisation of the Report"));
push(para("Chapter 2 reviews the literature and develops the conceptual framework. Chapter 3 states the objectives, hypotheses, scope and methodology. Chapter 4 presents the data analysis, results, and the risk and regulatory evaluation. Chapter 5 gives findings, recommendations, an implementation plan and conclusions. References, the questionnaire, consent statement and statistical outputs follow as appendices."));

// ---------------- CHAPTER 2 ----------------
push(chapter("Chapter 2", "Review of Literature and Conceptual Background", "ch2"));
push(h2("2.1 Technology Acceptance and Usability"));
push(para("The Technology Acceptance Model (TAM) explains that perceived usefulness and perceived ease of use shape attitudes and intention to use a technology (Davis, 1989). The Unified Theory of Acceptance and Use of Technology (UTAUT) later integrated eight earlier models and added social influence and facilitating conditions (Venkatesh et al., 2003). In banking, ease of use is the most visible part of the experience: customers judge an app within seconds of opening it. This study therefore treats App Usability as a core component of service experience, drawing its items from the TAM and UTAUT ease-of-use constructs."));
push(h2("2.2 Service Quality in Digital Channels"));
push(para("SERVQUAL measured service quality as the gap between expectations and perceptions across reliability, responsiveness, assurance, empathy and tangibles (Parasuraman et al., 1988). For electronic channels, E-S-QUAL reframed the dimensions as efficiency, system availability, fulfilment and privacy, and added a recovery scale (E-RecS-QUAL) for problem handling (Parasuraman et al., 2005; Zeithaml et al., 2002). Higher service quality is consistently linked to favourable behavioural intentions such as loyalty and willingness to recommend, while poor quality increases the likelihood of defection (Zeithaml et al., 1996). This study measures Service Quality through reliability, accuracy, responsiveness and effective problem resolution."));
push(h2("2.3 Trust, Security and Perceived Value"));
push(para("Trust reduces perceived risk and is a precondition for online transactions; Gefen et al. (2003) showed that trust works alongside usefulness and ease of use in shaping online behaviour. In digital banking, trust has a security component (safe transactions and data protection) and a fairness component (how the bank treats customers when something goes wrong). Perceived value is the overall assessment of what is received relative to what is given (Zeithaml, 1988), and was later operationalised across functional, emotional and social dimensions (Sweeney & Soutar, 2001). Customers who see little value in fees, charges or features have little reason to stay when a competitor offers more."));
push(h2("2.4 Satisfaction, Switching Costs and Churn"));
push(para("The expectation-confirmation paradigm holds that satisfaction arises when performance meets or exceeds expectations (Oliver, 1980), and Bhattacherjee (2001) adapted it to explain continued use of information systems. Satisfaction increases retention and profitability (Anderson & Sullivan, 1993; Reichheld & Sasser, 1990). In service industries, customers switch because of core service failures, service encounter failures, pricing, inconvenience and competition, among other reasons (Keaveney, 1995). The push-pull-mooring view of switching adds that customers are pushed by dissatisfaction, pulled by alternatives and held back by mooring factors such as switching costs (Bansal et al., 2005). Switching barriers raise repurchase intention, but their effect is strongest when satisfaction is low (Jones et al., 2000)."));
push(h2("2.5 Churn Prediction"));
push(para("Churn prediction applies statistical and machine-learning models to identify customers likely to leave. Logistic regression remains a benchmark because it is transparent, while tree-based ensembles often improve accuracy on non-linear patterns (Verbeke et al., 2012). Most prediction research uses transactional or billing records. Survey-based service-experience measures add attitudes that behavioural logs cannot capture, such as trust and perceived value, and can be combined with behaviour data to produce explainable risk scores. This study uses both and tests two models."));
push(h2("2.6 Research Gap and Conceptual Framework"));
push(para("Prior work typically studies either attitudes (satisfaction, trust) or behaviour (usage, attrition) in isolation, and rarely turns the findings into a deployable prediction tool for Indian digital banking customers. The conceptual framework used here proposes that four service-experience antecedents (Service Quality, App Usability, Trust & Security, Perceived Value) raise Customer Satisfaction; satisfaction, trust and switching costs reduce Churn Intention; and customer behaviour (usage, complaints, competing apps) provides additional signals for prediction. Demographic factors are tested as moderators of difference."));
push(para("Figure 2.1 shows the conceptual framework that guides the study. The left-hand block contains the four service-experience antecedents. Each is hypothesised to raise Customer Satisfaction (H1 to H4). Satisfaction is expected to reduce Churn Intention (H5). Trust & Security is also expected to reduce churn intention directly (H6), because security concerns can prompt a customer to leave even when other aspects of the service are satisfactory. Switching Cost is a barrier that reduces churn intention (H7), whereas the number of complaints a customer has raised is a behavioural signal expected to increase it (H8). Finally, demographic characteristics (age, gender and type of bank) are tested for differences in churn intention (H9 to H11), and all experience and behaviour variables are combined in a prediction model that classifies customers as at risk or not."));
push(fig("2.1", "Conceptual framework of the study", "framework", 535));
push(h2("2.7 Hypothesis Development"));
push(para("The hypotheses follow directly from the framework and the literature reviewed above. Each is stated in the direction that theory predicts. Table 2.1 summarises the path, expected sign and theoretical support."));
push(h3("Antecedents of satisfaction (H1 to H4)"));
push(para("Service quality is a well-established antecedent of satisfaction and of favourable behavioural intentions (Parasuraman et al., 2005; Zeithaml et al., 1996). When digital services are reliable, accurate and responsive, customers' experience confirms or exceeds their expectations, which raises satisfaction (Oliver, 1980). H1 therefore proposes a positive effect of service quality on satisfaction. TAM and UTAUT show that ease of use shapes how people evaluate a technology (Davis, 1989; Venkatesh et al., 2003), so H2 proposes that app usability raises satisfaction. Trust reduces perceived risk and increases confidence in online transactions (Gefen et al., 2003), so H3 proposes that trust and security raise satisfaction. Perceived value, the trade-off between what customers receive and what they give up (Zeithaml, 1988; Sweeney & Soutar, 2001), is expected in H4 to increase satisfaction."));
push(h3("Drivers of churn intention (H5 to H8)"));
push(para("Satisfied customers are more likely to stay (Anderson & Sullivan, 1993; Bhattacherjee, 2001), and dissatisfaction is a primary push factor in switching decisions (Bansal et al., 2005), so H5 proposes a negative effect of satisfaction on churn intention. Because trust protects the relationship when customers weigh the risk of staying, H6 proposes a direct negative effect of trust and security on churn intention in addition to its indirect effect through satisfaction. Switching barriers keep customers with a provider (Jones et al., 2000), so H7 expects higher switching cost to reduce churn intention. Service failures and the need to complain are among the most common triggers of switching in service industries (Keaveney, 1995), so H8 expects customers who have raised more complaints to show higher churn intention."));
push(h3("Demographic differences (H9 to H11)"));
push(para("Evidence on whether age, gender and type of bank change the intention to leave is mixed, and the framework gives no strong directional prediction. H9 to H11 are therefore exploratory and non-directional: they test whether churn intention differs across age groups, between men and women, and by bank type. If they do not, retention should be targeted by experience and behaviour and not by demographics."));
push(table("2.1", "Hypotheses, expected direction and theoretical support", ["No.", "Path", "Sign", "Theoretical support"], [
  ["H1", "Service Quality → Satisfaction", "+", "Oliver (1980); Parasuraman et al. (2005); Zeithaml et al. (1996)"],
  ["H2", "App Usability → Satisfaction", "+", "Davis (1989); Venkatesh et al. (2003)"],
  ["H3", "Trust & Security → Satisfaction", "+", "Gefen et al. (2003)"],
  ["H4", "Perceived Value → Satisfaction", "+", "Zeithaml (1988); Sweeney & Soutar (2001)"],
  ["H5", "Satisfaction → Churn Intention", "-", "Anderson & Sullivan (1993); Bhattacherjee (2001); Bansal et al. (2005)"],
  ["H6", "Trust & Security → Churn Intention", "-", "Gefen et al. (2003)"],
  ["H7", "Switching Cost → Churn Intention", "-", "Jones et al. (2000); Bansal et al. (2005)"],
  ["H8", "Complaints raised → Churn Intention", "+", "Keaveney (1995)"],
  ["H9", "Age group → Churn Intention", "differs", "Exploratory"],
  ["H10", "Gender → Churn Intention", "differs", "Exploratory"],
  ["H11", "Bank type → Churn category", "differs", "Exploratory"],
], [800, 3300, 900, 4026], { left: true }));

// ---------------- CHAPTER 3 ----------------
push(chapter("Chapter 3", "Objectives, Hypotheses, Scope and Research Methodology", "ch3"));
push(h2("3.1 Research Objectives"));
push(bullets([
  "To examine the FinTech and regulatory context of digital banking in India and its implications for customer retention.",
  "To measure customers' perceptions of service quality, app usability, trust and security, perceived value, satisfaction and switching cost.",
  "To determine the effect of service-experience factors on customer satisfaction and of satisfaction and related factors on churn intention.",
  "To test whether churn intention differs by age, gender and type of bank.",
  "To build and validate a prediction model for churn intention using experience and behaviour variables.",
  "To evaluate the risk, regulatory and data-protection implications and propose practical recommendations with an implementation plan.",
]));
push(h2("3.2 Hypotheses"));
push(para("Based on the conceptual framework (Figure 2.1) and the hypothesis development in Section 2.7, the following hypotheses are tested at the 5% significance level (Table 3.1), together with the technique used for each."));
push(table("3.1", "Research hypotheses", ["No.", "Hypothesis", "Technique"], [
  ["H1-H4", "Service quality, app usability, trust and security and perceived value each positively affect satisfaction", "Multiple regression"],
  ["H5", "Satisfaction negatively affects churn intention", "Multiple regression"],
  ["H6", "Trust and security negatively affect churn intention", "Multiple regression"],
  ["H7", "Switching cost negatively affects churn intention", "Multiple regression"],
  ["H8", "Number of complaints raised is positively related to churn intention", "Pearson correlation"],
  ["H9", "Churn intention differs across age groups", "One-way ANOVA"],
  ["H10", "Churn intention differs between male and female customers", "Independent t-test"],
  ["H11", "Churn-intention category is associated with type of bank", "Chi-square test"],
], [1100, 5826, 2100], { left: true }));
push(h2("3.3 Scope of the Study"));
push(para("The study covers retail customers aged 18 and above who actively use mobile banking, net banking or a bank app in India. It examines their intention to leave (not actual closure of accounts), and focuses on their primary bank. Corporate banking, merchant payments and cryptocurrency platforms are out of scope. The study is cross-sectional and reflects views at one point in time."));
push(h2("3.4 Research Design"));
push(para("A descriptive and analytical (cross-sectional) design was adopted, supported by a design-and-validate step in which the findings were turned into a working churn-scoring prototype. The design follows the sequence: problem identification, literature review, instrument design, data collection, reliability testing, hypothesis testing, model building, regulatory evaluation and recommendations."));
push(h2("3.5 Population, Sample and Sampling Technique"));
if (SIM) {
  push(para(`The target population for the proposed study is digital banking users in India aged 18 and above, who would be reached by convenience and snowball sampling through the Google Form (Appendix A) with a screening question for monthly use of a bank app. In this AI-assisted research exercise, the form was not circulated. Instead, a dataset of ${n} cases was generated by a Python simulation that reproduces the structure of the form's export (profile, behaviour and 26 Likert items). The simulation assumes the relationships proposed in the conceptual framework (Chapter 2), with random noise.`));
  push(para([B("Data source and disclosure: "), tr(`The ${n} "respondents" in this report are simulated and do not represent real people. The purpose is to demonstrate how AI tools can support each stage of a research project (design, instrument, analysis, interpretation and reporting). Because the relationships were assumed when generating the data, the results show that the analytical pipeline works and are not empirical evidence about real digital banking customers. The same code and report regenerate automatically when real form responses are supplied.`)]));
} else {
  push(para(`The target population is digital banking users in India aged 18 and above. A non-probability convenience sample, supplemented by snowball referrals through student, professional and family networks, was used because no sampling frame of digital banking customers is publicly available. The course requirement is a minimum of 100 respondents; the analysis dataset contains ${n} complete responses. A screening question excluded people who do not use a bank app or net banking at least once a month.`));
}
push(h2("3.6 Research Instrument"));
push(para((SIM ? "The instrument is a structured online questionnaire created in Google Forms" : "Data were collected through a structured online questionnaire created in Google Forms") + " (Appendix A; the form-creation script is supplied with the project files). It has four parts: informed consent and screening; respondent profile (six items); behaviour (five items); and 26 statements on seven constructs measured on a five-point Likert scale (1 = Strongly disagree, 5 = Strongly agree). Items were adapted from validated scales (Table 3.2). Churn intention is positively worded, so a higher score means a stronger intention to leave."));
push(table("3.2", "Constructs, items and sources", ["Construct", "Items", "Source (adapted from)"], Q.constructs.map((c) => [`${c.name} (${c.code})`, String(c.items.length), c.source.replace("Adapted from ", "")]), [2600, 800, 5626], { left: true }));
push(para("Operationally, Service Quality is the customer's assessment of how reliably, accurately and responsively the bank delivers digital services and resolves problems. App Usability is the perceived ease of learning, navigating and completing tasks on the app. Trust & Security is the belief that the bank keeps transactions and data safe and treats customers fairly when something goes wrong. Perceived Value is the customer's overall judgement of benefits received relative to charges and effort. Satisfaction is the overall evaluation of the digital banking experience against expectations. Switching Cost is the perceived time, effort and loss of benefits involved in moving to another bank. Churn Intention is the stated likelihood of switching providers or withdrawing from the bank's digital channels in the next six months."));
push(h2("3.7 Data Sources and Tools"));
push(para((SIM ? "Primary data are simulated to follow the questionnaire structure (Section 3.5). " : "Primary data came from the questionnaire. ") + "Secondary data on UPI volumes, customer grievances and regulation were taken from NPCI-reported statistics, RBI publications and the Government of India (see References). Analysis was carried out in Python (pandas, SciPy, statsmodels and scikit-learn). Techniques used were: Cronbach's alpha for reliability; frequencies, means and standard deviations; Pearson correlation; multiple linear regression with variance-inflation checks; one-way ANOVA; independent-samples t-test (Welch); chi-square test of association; and logistic-regression and random-forest classification with permutation importance."));
push(h2("3.8 Ethical Considerations"));
push(para(SIM ? "No human participants took part in this exercise, so no personal data were collected. If the questionnaire is used with real respondents, the consent statement in Appendix B must precede participation, responses must remain anonymous, and no sensitive data may be collected. The design follows the data-minimisation and purpose-limitation principles of the Digital Personal Data Protection Act, 2023. The use of AI assistance (Claude, by Anthropic) in drafting, coding and analysis is disclosed in the declaration and acknowledgement. All sources are acknowledged in APA 7th edition format." : "Participation was voluntary and preceded by an informed-consent statement (Appendix B). Responses are anonymous; no names, phone numbers, email addresses, account numbers, passwords or OTPs were collected, in line with the data-minimisation and purpose-limitation principles of the Digital Personal Data Protection Act, 2023. Respondents could leave at any time and the data are used only for this academic project and stored securely. All sources are acknowledged in APA 7th edition format."));
push(h2("3.9 Limitations of the Design"));
push(para("Convenience sampling limits generalisation to all Indian digital banking users, and the sample may over-represent younger, urban and educated respondents. Self-reported data are subject to social-desirability and recall bias. Intention is not behaviour: some customers who say they intend to leave will not do so. These limits are reflected in the cautious interpretation of results." + (SIM ? " Most importantly, the data are simulated: relationships were assumed in generating them, so the findings cannot be generalised to real customers." : "")));

// ---------------- CHAPTER 4 ----------------
push(chapter("Chapter 4", "Data Analysis, Results and Interpretation", "ch4"));
push(h2("4.1 Data Preparation and Reliability"));
push(para(`${SIM ? "(Simulated data, see Section 3.5.) " : ""}The dataset has ${n} responses and ${Q.constructs.reduce((s, c) => s + c.items.length, 0)} scale items. All consent and screening conditions were met, there are no missing values, and all Likert responses lie between 1 and 5. Composite scores were computed as the mean of each construct's items. Reliability was assessed using Cronbach's alpha, with 0.70 as the usual minimum for research scales (Nunnally, 1978; Hair et al., 2019). As Table 4.1 shows, every construct exceeds this threshold (range ${f3(Math.min(...Object.values(al)))} to ${f3(Math.max(...Object.values(al)))}), so the scales are internally consistent.`));
push(table("4.1", "Reliability and descriptive statistics of constructs", ["Construct", "Items", "Cronbach's α", "Mean", "SD", "Min", "Max"],
  Object.keys(Q.constructs.reduce((o, c) => ((o[c.code] = 1), o), {})).map((k) => [NAMES[k], String(Q.constructs.find((c) => c.code === k).items.length), f3(al[k]), f2(d[k][0]), f2(d[k][1]), f2(d[k][2]), f2(d[k][3])]),
  [2326, 900, 1750, 1000, 1000, 1025, 1025]));
push(h2("4.2 Respondent Profile"));
const dm = R.demo;
const share = (o) => Object.entries(o).map(([k, v]) => `${k} (${pc(v)})`).join(", ");
push(para(`Table 4.2 profiles the ${n} respondents. By age, the sample is concentrated in the younger groups: ${share(dm.age_group)}. Gender is ${share(dm.gender)}. Respondents hold their primary account with ${share(dm.primary_bank_type)}. A majority have more than one year of digital banking experience, and ${pc(dm.uses_competitor_app.Yes || 0)} also actively use a competing bank or neo-bank app. On average respondents log in ${f2(R.behav.logins_per_month[0])} times and make ${f2(R.behav.transactions_per_month[0])} digital transactions a month, raise ${f2(R.behav.complaints_12m[0])} complaints a year and use ${f2(R.behav.banking_apps_used[0])} banking apps.`));
const prof = [];
for (const [lab, key] of [["Age group", "age_group"], ["Gender", "gender"], ["Occupation", "occupation"], ["Annual income", "annual_income"], ["Primary bank", "primary_bank_type"], ["Experience", "digital_banking_experience"]])
  for (const [k, v] of Object.entries(dm[key])) prof.push([lab, k, String(v), pc(v)]);
push(table("4.2", "Respondent profile (n = " + n + ")", ["Variable", "Category", "Count", "Percent"], prof, [2200, 3626, 1500, 1700], { left: true }));
push(figRow([["4.1", "Age group of respondents", "age"], ["4.2", "Type of primary bank", "bank"]]));
push(figRow([["4.3", "Occupation of respondents", "occ"], ["4.4", "Annual household income", "inc"]]));
push(h2("4.3 Descriptive Findings"));
push(para(`Respondents rate App Usability highest (M = ${f2(d.AU[0])}) and Service Quality (M = ${f2(d.SQ[0])}) and Satisfaction (M = ${f2(d.CS[0])}) comfortably above the scale midpoint, while Perceived Value is lower (M = ${f2(d.PV[0])}) and Switching Cost is moderate (M = ${f2(d.SC[0])}). The mean Churn Intention is ${f2(d.CI[0])} (SD = ${f2(d.CI[1])}), below the midpoint, so most customers are not planning to leave in the short term. Using cut-offs of below 2.4, 2.4 to 3.4 and 3.4 and above, ${lo} respondents (${pc(lo)}) show low, ${mo} (${pc(mo)}) moderate and ${hi} (${pc(hi)}) high churn intention. This ${pc(mo + hi)} with at least moderate intention is a sizeable at-risk group for a bank to monitor.`));
push(figRow([["4.5", "Churn intention category", "churncat"], ["4.6", "Mean construct scores", "means"]]));
push(h2("4.4 Correlation Analysis"));
push(para(`Table 4.3 presents Pearson correlations among the constructs. Churn Intention is negatively correlated with Satisfaction (r = ${f3(corrCI.CS)}), Service Quality (r = ${f3(corrCI.SQ)}), Trust & Security (r = ${f3(corrCI.TS)}), Perceived Value (r = ${f3(corrCI.PV)}), App Usability (r = ${f3(corrCI.AU)}) and Switching Cost (r = ${f3(corrCI.SC)}). Satisfaction correlates positively with all four service-experience antecedents (r from ${f3(Math.min(R.corr.CS.SQ, R.corr.CS.AU, R.corr.CS.TS, R.corr.CS.PV))} to ${f3(Math.max(R.corr.CS.SQ, R.corr.CS.AU, R.corr.CS.TS, R.corr.CS.PV))}). Among behavioural variables, transactions per month (r = ${f3(R.beh_corr.transactions_per_month[0])}, ${fmtP(R.beh_corr.transactions_per_month[1])}) and logins per month (r = ${f3(R.beh_corr.logins_per_month[0])}, ${fmtP(R.beh_corr.logins_per_month[1])}) are negatively related to churn intention, indicating that more engaged customers are less likely to plan an exit.`));
const ck = ["SQ", "AU", "TS", "PV", "CS", "SC", "CI"];
push(table("4.3", "Pearson correlation matrix", ["", ...ck.map((k) => k)], ck.map((a) => [a, ...ck.map((b) => (a === b ? "1" : f3(R.corr[a][b]) + (R.corr_p[a][b] < 0.05 ? "*" : "")))]), [1100, ...ck.map(() => 1132)], { note: "* significant at the 5% level. SQ = Service Quality, AU = App Usability, TS = Trust & Security, PV = Perceived Value, CS = Satisfaction, SC = Switching Cost, CI = Churn Intention." }));
push(fig("4.7", "Correlation heat-map of constructs", "corr", 360));
push(h2("4.5 Regression Analysis and Tests of H1 to H7"));
push(h3("4.5.1 Determinants of satisfaction (H1-H4)"));
push(para(`A multiple regression of Satisfaction on the four antecedents explains ${(r1.r2 * 100).toFixed(1)}% of its variance (adjusted R² = ${f3(r1.adj)}, F = ${f2(r1.F)}, ${fmtP(r1.Fp)}). As Table 4.4 shows, ${["SQ", "AU", "TS", "PV"].filter((k) => sig(r1.coef[k][3])).map((k) => NAMES[k]).join(", ")} ${["SQ", "AU", "TS", "PV"].filter((k) => sig(r1.coef[k][3])).length === 4 ? "all" : ""} have significant positive effects. The strongest predictor is ${NAMES[topCS]} (β = ${f3(r1.std[topCS])}). Hypotheses H1 to H4 are ${["SQ", "AU", "TS", "PV"].every((k) => sig(r1.coef[k][3]) && r1.coef[k][0] > 0) ? "all supported" : "partly supported (see Table 4.6)"}. Practically, a bank that improves app usability, service reliability, perceived security and the value customers see in its charges will raise satisfaction.`));
push(table("4.4", "Regression of Satisfaction on service-experience factors", ["Predictor", "B", "SE", "t", "Sig. (p)", "Std. β"],
  ["SQ", "AU", "TS", "PV"].map((k) => [NAMES[k], f3(r1.coef[k][0]), f3(r1.coef[k][1]), f2(r1.coef[k][2]), fmtP(r1.coef[k][3]).replace("p ", ""), f3(r1.std[k])]), [2826, 1100, 1100, 1100, 1500, 1400],
  { note: `Dependent variable: Satisfaction. R² = ${f3(r1.r2)}, adjusted R² = ${f3(r1.adj)}, F = ${f2(r1.F)}. n = ${n}.` }));
push(h3("4.5.2 Determinants of churn intention (H5-H7)"));
push(para(`The second regression explains ${(r2.r2 * 100).toFixed(1)}% of the variance in churn intention (adjusted R² = ${f3(r2.adj)}, F = ${f2(r2.F)}, ${fmtP(r2.Fp)}). Variance-inflation factors lie between ${Math.min(...Object.values(R.vif))} and ${Math.max(...Object.values(R.vif))}, well below 5, so multicollinearity is not a concern. The significant predictors are ${sigCI.map((k) => `${NAMES[k]} (β = ${f3(r2.std[k])})`).join(", ")}. ${sig(r2.coef.CS[3]) ? "Satisfaction has the largest effect, supporting H5. " : "H5 is not supported. "}${sig(r2.coef.TS[3]) ? "Trust and security also lower churn intention directly, supporting H6. " : ""}${sig(r2.coef.SC[3]) ? "Higher switching costs are associated with lower intention to leave, supporting H7. " : ""}${!sig(r2.coef.SQ[3]) || !sig(r2.coef.AU[3]) ? "Service Quality and App Usability show no significant direct effect once Satisfaction is in the model, which is consistent with their influence operating through satisfaction." : ""}`));
push(table("4.5", "Regression of Churn Intention", ["Predictor", "B", "SE", "t", "Sig. (p)", "Std. β"],
  ["CS", "TS", "SC", "SQ", "AU", "PV"].map((k) => [NAMES[k], f3(r2.coef[k][0]), f3(r2.coef[k][1]), f2(r2.coef[k][2]), fmtP(r2.coef[k][3]).replace("p ", ""), f3(r2.std[k])]), [2826, 1100, 1100, 1100, 1500, 1400],
  { note: `Dependent variable: Churn Intention. R² = ${f3(r2.r2)}, adjusted R² = ${f3(r2.adj)}, F = ${f2(r2.F)}. n = ${n}.` }));
push(fig("4.8", "Standardised regression coefficients for Churn Intention", "beta", 340));
push(h2("4.6 Tests of Difference and Association (H8 to H11)"));
const an = R.anova_age, tt = R.ttest, ch = R.chi_bank;
push(para(`H8. The correlation between complaints raised and churn intention is r = ${f3(R.beh_corr.complaints_12m[0])} (${fmtP(R.beh_corr.complaints_12m[1])}), so H8 is ${sig(R.beh_corr.complaints_12m[1]) && R.beh_corr.complaints_12m[0] > 0 ? "supported" : "not supported at the 5% level"}. H9. A one-way ANOVA shows ${sig(an.p) ? "a significant" : "no significant"} difference in churn intention across age groups, F(4, ${n - 5}) = ${f2(an.F)}, ${fmtP(an.p)}. H10. Mean churn intention of men (M = ${f2(tt.male[0])}, SD = ${f2(tt.male[1])}, n = ${tt.male[2]}) and women (M = ${f2(tt.female[0])}, SD = ${f2(tt.female[1])}, n = ${tt.female[2]}) ${sig(tt.p) ? "differs significantly" : "does not differ significantly"}, Welch t = ${f2(tt.t)}, ${fmtP(tt.p)}. H11. The chi-square test of bank type and churn category gives χ²(${ch.dof}) = ${f2(ch.chi2)}, ${fmtP(ch.p)} (Cramér's V = ${f3(ch.V)}), so there is ${sig(ch.p) ? "a significant" : "no significant"} association. Some cells in the cross-tabulation have expected counts below five, so this result should be read with caution. Customers who also use a competing app report a mean churn intention of ${f2(R.ttest_comp.yes)} compared with ${f2(R.ttest_comp.no)} for others (t = ${f2(R.ttest_comp.t)}, ${fmtP(R.ttest_comp.p)}).`));
push(table("4.6", "Summary of hypothesis tests", ["No.", "Hypothesis", "Statistic", "p-value", "Decision"],
  H.map((h) => [h[0], h[1], h[4], fmtP(h[2]).replace("p ", ""), dec(h)]), [700, 4426, 1300, 1200, 1400], { left: false }));
push(h2("4.7 Prediction of Churn Intention"));
push(para(`To move from explanation to prediction, respondents with a churn-intention score of 3.0 or higher (${(R.pos_rate * 100).toFixed(1)}% of the sample) were classed as at risk. Eleven predictors (the six experience constructs, four behavioural measures and use of a competing app) were used to train a logistic regression and a random forest on 75% of the data, and evaluated on the remaining 25% as well as through five-fold cross-validation. Table 4.7 reports performance. ${R.ml_best} performed best on the hold-out set, with an AUC of ${f3(ml.auc)}, accuracy of ${f3(ml.acc)}, precision of ${f3(ml.prec)} and recall of ${f3(ml.rec)}. Cross-validated AUC values of about ${f2(ml.cv_auc)} suggest the model is useful but that single-split results should not be over-read given the modest sample.`));
push(table("4.7", "Performance of churn-intention classifiers", ["Model", "Accuracy", "Precision", "Recall", "F1", "AUC", "5-fold CV AUC"],
  Object.entries(R.ml).map(([k, v]) => [k, f3(v.acc), f3(v.prec), f3(v.rec), f3(v.f1), f3(v.auc), `${f3(v.cv_auc)} (±${f3(v.cv_sd)})`]), [1750, 1450, 1350, 1000, 800, 800, 1876]));
const topImp = Object.entries(R.imp).slice(0, 3).map(([k]) => NAMES[k] || k.replace(/_/g, " ")).join(", ");
push(para(`Permutation importance (Figure 4.10) shows that the most influential predictors are ${topImp}. This ordering matches the regression results and indicates that a bank can combine a short satisfaction pulse survey with transaction and login data to rank customers by risk. The model has been implemented as an interactive web calculator and a Python scoring script (${REPO}), which output a churn probability and a Low, Medium or High risk band with the main drivers for each customer.`));
push(figRow([["4.9", "ROC curves (hold-out set)", "roc"]]));
push(fig("4.10", "Permutation importance of predictors", "importance", 360));
push(h2("4.8 Risk, Regulatory and Governance Evaluation"));
push(h3("4.8.1 Risks and benefits"));
push(para("Digital banking offers customers convenience, speed, lower cost, 24x7 access and wider financial inclusion; it offers banks lower servicing cost and richer data; and it offers society a more formal and transparent financial system. The same features create risks: payment and app outages and failed transactions, phishing, SIM-swap and social-engineering fraud, identity theft, over-collection or misuse of personal data, algorithmic bias in scoring, vendor concentration in cloud and FinTech partners, and the digital exclusion of customers with low digital literacy. The analysis in this study links these risks directly to retention: security perception and satisfaction are the strongest factors lowering churn intention, so a security failure is both a compliance event and a commercial loss."));
push(h3("4.8.2 Applicable legal and regulatory framework"));
push(table("4.8", "Regulatory framework relevant to digital banking retention", ["Instrument", "Regulator", "Relevance to this study"], [
  ["Payment and Settlement Systems Act, 2007; NPCI rules for UPI", "RBI / NPCI", "Legal basis for payment systems; sets participation, settlement and dispute rules for UPI and related products."],
  ["RBI (Authentication Mechanisms for Digital Payment Transactions) Directions, 2025", "RBI", "Requires at least two distinct authentication factors for domestic digital payments, with risk-based and alternative methods beyond SMS OTP; compliance due 1 April 2026 (RBI, 2025b)."],
  ["Master Direction on Digital Payment Security Controls, 2021", "RBI", "Baseline security governance and controls for banks' internet and mobile channels (RBI, 2021a)."],
  ["Customer Protection: Limiting Liability of Customers in Unauthorised Electronic Banking Transactions, 2017", "RBI", "Zero customer liability for third-party breaches reported within three working days; strengthens trust (RBI, 2017)."],
  ["RBI Integrated Ombudsman Scheme, 2021", "RBI", "Single-window grievance redress; 13.34 lakh complaints in 2024-25 (RBI, 2021b; 2025a)."],
  ["Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025", "MeitY / Data Protection Board", "Consent, purpose limitation, data minimisation, breach reporting and penalties; Rules notified 14 November 2025 with obligations phased over 18 months (Government of India, 2023; Press Information Bureau, 2025)."],
  ["Information Technology Act, 2000 and CERT-In Directions, 2022", "MeitY / CERT-In", "Cyber-security obligations and incident reporting within six hours (CERT-In, 2022)."],
], [3326, 1500, 4200], { left: true }));
push(h3("4.8.3 Data protection, security and governance issues"));
push(para("A churn-scoring system processes personal data, so under the DPDP framework a bank acts as a data fiduciary. It must obtain valid consent or rely on a lawful ground, use the data only for the stated purpose, limit collection to what is needed, keep it accurate and secure, report breaches and honour access, correction and erasure rights. Three issues stand out. First, purpose creep: data collected for service delivery should not be repurposed for aggressive retention offers without notice. Second, fairness and explainability: customers flagged as high-risk should not be treated adversely (for example through reduced service), and model drivers should be explainable to auditors. Third, third-party risk: scoring models hosted with FinTech or cloud partners require contractual safeguards, audit rights and data-localisation checks."));
push(h3("4.8.4 RegTech and compliance improvements"));
push(bullets([
  "Consent management: a central, auditable consent register with withdrawal options, aligned to DPDP requirements.",
  "Automated monitoring: real-time fraud and anomaly detection feeding both the security team and the retention team.",
  "Model governance: model cards, bias tests and logs of every score, with human review of high-impact decisions.",
  "Automated regulatory reporting: dashboards that track grievance turnaround, failed-transaction rates and breach-reporting clocks.",
  "Privacy-preserving analytics: pseudonymised data and role-based access for the analytics team.",
]));

push(h2("4.9 Discussion of Results"));
push(paras([
  `The results fit the logic of the expectation-confirmation and service-quality literature. Satisfaction behaves as the central mechanism: perceptions of the service (quality, usability, trust and value) account for more than half of its variance, and satisfaction is in turn the strongest single predictor of the wish to leave (Oliver, 1980; Anderson & Sullivan, 1993). The finding that trust and security keep a direct effect on churn intention beyond their effect on satisfaction is consistent with work showing that trust reduces perceived risk in online transactions (Gefen et al., 2003). In a market where fraud stories are common, customers appear to treat security as a threshold requirement that cannot be offset by a pleasant interface.`,
  `Switching cost lowers churn intention in the sample, in line with the switching-barrier literature (Jones et al., 2000; Bansal et al., 2005). However, its effect is much smaller than that of satisfaction, and its simple correlation with the other constructs is close to zero, which suggests that barriers are a separate consideration and not a by-product of a good experience. The weak or absent effects of age, gender and bank type are also informative: churn intention is a matter of experience and engagement, and demographic targeting would add little. Engagement variables (transactions and logins) add predictive value because they capture behaviour that customers do not report in a survey, which supports combining attitudinal and behavioural data in prediction (Verbeke et al., 2012).`,
  `Two cautions apply. First, the data are cross-sectional and self-reported, so the regression coefficients indicate association, not proof of cause. Second, the prediction results come from a modest sample; the cross-validated AUC is lower than the hold-out value, and any bank adopting the approach should validate the model on its own, larger data before using it for decisions.`,
]));
// ---------------- CHAPTER 5 ----------------
push(chapter("Chapter 5", "Findings, Recommendations and Conclusion", "ch5"));
push(h2("5.1 Major Findings"));
if (SIM) push(para("The findings below describe the simulated dataset and demonstrate the analytical approach; they should be re-estimated on real survey data."));
push(bullets([
  `Reliable measurement: all seven scales have Cronbach's alpha above 0.70 (${f3(Math.min(...Object.values(al)))} to ${f3(Math.max(...Object.values(al)))}).`,
  `Mean churn intention is ${f2(d.CI[0])} on a five-point scale; ${pc(hi)} of respondents show high and ${pc(mo)} moderate intention to leave.`,
  `Satisfaction is explained (R² = ${f3(r1.r2)}) by service quality, app usability, trust and security and perceived value, with ${NAMES[topCS]} the strongest driver.`,
  `Churn intention is explained (R² = ${f3(r2.r2)}) mainly by ${sigCI.map((k) => NAMES[k]).join(", ")}; satisfaction has the largest effect.`,
  `Demographic differences are ${[an.p, tt.p, ch.p].every((p) => !sig(p)) ? "small: age, gender and bank type do not significantly differentiate churn intention" : "present for at least one of age, gender and bank type (see Table 4.6)"}, so retention efforts should be targeted by experience and behaviour, not by demographics.`,
  `A ${R.ml_best.toLowerCase()} model predicts at-risk customers with an AUC of ${f3(ml.auc)}; engagement (transactions and logins) and satisfaction are leading signals.`,
]));
push(h2("5.2 Recommendations"));
push(para("The recommendations below are tied to the evidence in Chapter 4 and are addressed to specific stakeholders."));
const rec = [
  ["1. Prioritise app usability and reliability", `${NAMES[topCS]} has the largest effect on satisfaction, and satisfaction is the strongest negative driver of churn. Banks should run quarterly usability testing, publish uptime and transaction-success targets, and fix the three most common friction points (login, payments, statements) first.`, "Banks / product teams"],
  ["2. Strengthen trust and security visibly", `Trust & Security lowers churn intention both through satisfaction and directly (β = ${f3(r2.std.TS)}). Adopt risk-based authentication under the 2025 RBI directions, send real-time alerts, and communicate the zero-liability protection clearly.`, "Banks / CISOs"],
  ["3. Make value transparent", `Perceived value shows a significant effect on satisfaction (β = ${f3(r1.std.PV)}) and on churn intention. Publish simple fee schedules, remove avoidable charges for engaged customers, and show customers the benefits they have earned.`, "Banks / pricing teams"],
  ["4. Deploy an early-warning churn score", `Combine a two-question satisfaction pulse with transaction and login frequency to score customers monthly. Route high-risk customers to a retention workflow (call-back, issue resolution, tailored offer). Use the prototype supplied with this project as the starting model.`, "Analytics / CRM teams"],
  ["5. Fix service recovery, not just service", "Complaints and support contacts are signals of risk. Set a 24-hour first-response and seven-day resolution standard for digital issues, close the loop with the customer, and track repeat complaints as a churn indicator.", "Customer-service heads"],
  ["6. Build loyalty through value, not lock-in", `Switching costs lower churn intention (β = ${f3(r2.std.SC)}), but trapping dissatisfied customers is poor practice and invites regulatory attention. Use linked services, rewards and convenience features that customers choose to keep.`, "Banks / FinTech partners"],
  ["7. Embed privacy and explainability in analytics", "Adopt consent records, purpose limitation and model documentation for churn scoring in line with the DPDP Act and Rules, and require audit rights over FinTech and cloud partners.", "DPO / Compliance"],
  ["8. For regulators", "Encourage standard, comparable disclosure of app availability, failed-transaction rates and grievance turnaround, and continue awareness campaigns for safe digital banking, particularly for first-time and older users.", "RBI / NPCI"],
];
push(table("5.1", "Evidence-based recommendations", ["Recommendation", "Rationale and action", "Responsible"], rec, [2200, 5226, 1600], { left: true }));
push(h2("5.3 Role of Data Analytics and AI"));
push(para("Analytics and AI can improve the service at three levels. Predictive models, such as the one built here, rank customers by churn risk so teams act before an account goes dormant. Natural-language processing of app-store reviews, call transcripts and complaints can reveal emerging pain points faster than annual surveys, and AI chatbots can resolve routine issues at any hour while handing complex cases to humans. Finally, anomaly detection on transactions strengthens fraud prevention, protecting the trust that this study shows is central to retention. Each use must be governed by the data-protection and fairness safeguards described in Section 4.8."));
push(h2("5.4 Implications for Stakeholders"));
push(bullets([
  [B("Customers: "), tr("should use the grievance channels available (bank first, then the RBI Integrated Ombudsman), enable security alerts, and compare apps on reliability and security as well as price or rewards.")],
  [B("Banks: "), tr("should treat satisfaction and trust as measurable operating metrics, monitor engagement as an early-warning signal, and fund usability and service recovery as retention investments, not only marketing.")],
  [B("FinTech firms and partners: "), tr("should design bank partnerships around shared service-level agreements, clear accountability for failed transactions and joint security monitoring, since customers hold the bank responsible for the whole journey.")],
  [B("Regulators: "), tr("can use customer-experience and grievance data as supervisory inputs, and should keep the guidance on authentication, liability and data protection consistent so that compliance does not become a source of customer friction.")],
]));
push(h2("5.5 Implementation Plan"));
push(table("5.2", "Action plan with outcomes, timeline, stakeholders and KPIs", ["Phase and timeline", "Key actions", "Stakeholders", "KPIs"], [
  ["Phase 1: Months 1-3", "Baseline survey; consent and data-governance set-up; define churn-risk bands; usability audit of top journeys", "CRM, Compliance, Product", "Survey response rate; baseline satisfaction and churn-intention scores"],
  ["Phase 2: Months 4-6", "Deploy churn-scoring pilot on one segment; launch retention workflow; revise fee transparency", "Analytics, Customer service, Pricing", "Model AUC at least 0.80; share of high-risk customers contacted within 7 days"],
  ["Phase 3: Months 7-9", "Release UX fixes; roll out risk-based authentication and alerts; service-recovery SLAs", "Product, Security, Operations", "Task success rate; app crash rate; complaint resolution time"],
  ["Phase 4: Months 10-12", "Scale scoring to all digital customers; model-governance review; repeat survey", "Analytics, Risk, Audit", "Reduction in churn intention score; retention rate of at-risk cohort; NPS"],
], [1700, 3426, 1800, 2100], { left: true }));
push(para("Expected benefits include lower attrition among at-risk customers, higher satisfaction and trust, fewer complaints, and demonstrable regulatory compliance. Progress should be reviewed quarterly by a steering group of product, analytics, compliance and customer-service heads."));
push(h2("5.6 Limitations and Scope for Future Research"));
push(para((SIM ? "The most important limitation is that the data are simulated, so the reported relationships reflect the assumptions built into the simulation; a real survey is needed before drawing conclusions about customers. " : "") + "Besides the sampling limitations in Section 3.9, intention was measured instead of actual closure of accounts, and the model has been validated on a modest sample. Future research could track customers longitudinally to link intention to actual attrition, use bank transaction data (with consent) to enrich the model, compare segments such as public and private sector banks or rural and urban users, and test additional constructs such as perceived risk, social influence and personalisation."));
push(h2("5.7 Conclusion"));
push(para(`This study examined why customers of digital banking services in India may leave and whether this can be predicted${SIM ? ", using a simulated dataset as an AI-assisted research exercise, so the results illustrate the method and not real customer behaviour" : ""}. It found that satisfaction is the central lever: it is shaped by app usability, service quality, trust and security and perceived value, and it in turn has the strongest negative effect on churn intention, alongside trust and switching cost. Engagement and satisfaction measures allow at-risk customers to be identified with useful accuracy, and a working prototype demonstrates how a bank can score and act on this risk. At the same time, retention analytics must respect the new data-protection regime and RBI's security and consumer-protection rules. Banks that invest in usability, visible security, transparent value and fast service recovery, supported by responsible analytics, are best placed to keep their customers in a market where leaving takes a few taps.`));

// ---------------- REFERENCES ----------------
const refs = [
  "Anderson, E. W., & Sullivan, M. W. (1993). The antecedents and consequences of customer satisfaction for firms. Marketing Science, 12(2), 125-143.",
  "Bansal, H. S., Taylor, S. F., & St. James, Y. (2005). \"Migrating\" to new service providers: Toward a unifying framework of consumers' switching behaviors. Journal of the Academy of Marketing Science, 33(1), 96-115.",
  "Bhattacherjee, A. (2001). Understanding information systems continuance: An expectation-confirmation model. MIS Quarterly, 25(3), 351-370.",
  "Business Standard. (2026, April 1). UPI transactions hit record Rs 29.52 trillion in March. https://www.business-standard.com/industry/news/upi-transactions-hit-record-rs-29-52-trillion-in-march-126040101247_1.html",
  "Business Today. (2026, August 24). 10 years of UPI: Transaction value surges 4,000-fold to reach Rs 314 lakh crore. https://www.businesstoday.in/india/story/10-years-of-upi-transaction-value-surges-4000-fold-to-reach-rs314-lakh-crore-550975-2026-08-24",
  "CERT-In. (2022). Directions relating to information security practices, procedure, prevention, response and reporting of cyber incidents for safe and trusted internet (28 April 2022). Ministry of Electronics and Information Technology, Government of India.",
  "Cronbach, L. J. (1951). Coefficient alpha and the internal structure of tests. Psychometrika, 16(3), 297-334.",
  "Davis, F. D. (1989). Perceived usefulness, perceived ease of use, and user acceptance of information technology. MIS Quarterly, 13(3), 319-340.",
  "Gefen, D., Karahanna, E., & Straub, D. W. (2003). Trust and TAM in online shopping: An integrated model. MIS Quarterly, 27(1), 51-90.",
  "Government of India. (2023). The Digital Personal Data Protection Act, 2023 (Act No. 22 of 2023).",
  "Hair, J. F., Black, W. C., Babin, B. J., & Anderson, R. E. (2019). Multivariate data analysis (8th ed.). Cengage Learning.",
  "Jones, M. A., Mothersbaugh, D. L., & Beatty, S. E. (2000). Switching barriers and repurchase intentions in services. Journal of Retailing, 76(2), 259-274.",
  "Keaveney, S. M. (1995). Customer switching behavior in service industries: An exploratory study. Journal of Marketing, 59(2), 71-82.",
  "Moneylife Digital Team. (2026, December 3). Digital payment failures and loan closure woes drive RBI ombudsman complaints to 3.68 lakh. Moneylife. https://www.moneylife.in/article/digital-payment-failures-and-loan-closure-woes-drive-rbi-ombudsman-complaints-to-368-lakh/82351.html",
  "Nunnally, J. C. (1978). Psychometric theory (2nd ed.). McGraw-Hill.",
  "Oliver, R. L. (1980). A cognitive model of the antecedents and consequences of satisfaction decisions. Journal of Marketing Research, 17(4), 460-469.",
  "Parasuraman, A., Zeithaml, V. A., & Berry, L. L. (1988). SERVQUAL: A multiple-item scale for measuring consumer perceptions of service quality. Journal of Retailing, 64(1), 12-40.",
  "Parasuraman, A., Zeithaml, V. A., & Malhotra, A. (2005). E-S-QUAL: A multiple-item scale for assessing electronic service quality. Journal of Service Research, 7(3), 213-233.",
  "Press Information Bureau. (2025, November 17). DPDP Rules, 2025 notified: A citizen-centric framework for privacy protection and responsible data use. Government of India. https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf",
  "Reichheld, F. F., & Sasser, W. E. (1990). Zero defections: Quality comes to services. Harvard Business Review, 68(5), 105-111.",
  "Reserve Bank of India. (2017). Customer protection: Limiting liability of customers in unauthorised electronic banking transactions (Circular, 6 July 2017). RBI.",
  "Reserve Bank of India. (2021a). Master Direction on digital payment security controls. RBI.",
  "Reserve Bank of India. (2021b). The Reserve Bank - Integrated Ombudsman Scheme, 2021. RBI.",
  "Reserve Bank of India. (2025a). Annual report of the Ombudsman scheme, 2024-25. https://rbi.org.in/scripts/PublicationsView.aspx?id=23441",
  "Reserve Bank of India. (2025b). Reserve Bank of India (Authentication mechanisms for digital payment transactions) Directions, 2025 (RBI/2025-26/79). https://rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12898",
  "Sweeney, J. C., & Soutar, G. N. (2001). Consumer perceived value: The development of a multiple item scale. Journal of Retailing, 77(2), 203-220.",
  "Venkatesh, V., Morris, M. G., Davis, G. B., & Davis, F. D. (2003). User acceptance of information technology: Toward a unified view. MIS Quarterly, 27(3), 425-478.",
  "Verbeke, W., Dejaeger, K., Martens, D., Hur, J., & Baesens, B. (2012). New insights into churn prediction in the telecommunication sector: A profit driven data mining approach. European Journal of Operational Research, 218(1), 211-229.",
  "Zeithaml, V. A. (1988). Consumer perceptions of price, quality, and value: A means-end model and synthesis of evidence. Journal of Marketing, 52(3), 2-22.",
  "Zeithaml, V. A., Berry, L. L., & Parasuraman, A. (1996). The behavioral consequences of service quality. Journal of Marketing, 60(2), 31-46.",
  "Zeithaml, V. A., Parasuraman, A., & Malhotra, A. (2002). Service quality delivery through web sites: A critical review of extant knowledge. Journal of the Academy of Marketing Science, 30(4), 362-375.",
];
push(chapter("References", "APA 7th Edition", "refs"));
refs.sort((a, b) => a.localeCompare(b)).forEach((r) => M.push(new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { line: 300, after: 120 }, indent: { left: 720, hanging: 720 }, children: [tr(r, { size: 24 })] })));

// ---------------- APPENDICES ----------------
push(chapter("Appendices", "Supporting Material", "app"));
push(h2("Appendix A: Questionnaire"));
push(para("The questionnaire was administered through Google Forms (script: form/create_google_form.gs). Scale items use a five-point scale: 1 = Strongly disagree, 2 = Disagree, 3 = Neutral, 4 = Agree, 5 = Strongly agree."));
push(h3("Section A: Consent and screening"));
push(para("Informed consent (see Appendix B) and: Do you use mobile banking, net banking or a bank app at least once a month? (Yes / No; No ends the survey)."));
push(h3("Section B: Respondent profile"));
Q.demo.forEach(([k, t, o], i) => push(para(`Q${i + 1}. ${t} (${o.join(" / ")})`, { after: 60 })));
push(h3("Section C: Digital banking behaviour"));
Q.behav.forEach(([k, t, o], i) => push(para(`Q${i + 7}. ${t}${o === "number" ? "" : " (" + o.join(" / ") + ")"}`, { after: 60 })));
push(h3("Section D: Experience with your bank's digital services (1-5)"));
let qn = 12;
Q.constructs.forEach((c) => {
  push(para([B(`${c.name} (${c.code})`), tr(` - ${c.source}`, { italics: true, size: 24 })], { after: 40, keepNext: true }));
  push(table(`A.${Q.constructs.indexOf(c)+1}`, `${c.name} items`, ["Item", "Statement", "1", "2", "3", "4", "5"], c.items.map((t, i) => [`${c.code}${i + 1}`, t, "☐", "☐", "☐", "☐", "☐"]), [800, 5826, 480, 480, 480, 480, 480], { left: true }));
});
push(h2("Appendix B: Informed Consent Statement"));
if (SIM) push(para("(Provided for use when the questionnaire is administered to real respondents.)"));
push(para("Title: Customer Churn Intention in Digital Banking Services (MBA capstone project, FinTech Application in Finance, Saveetha School of Management). Purpose: to understand how customers' experience of digital banking relates to their intention to continue with their bank. Procedure: you will answer about 40 short questions in about six minutes. Voluntary: participation is entirely voluntary and you may stop at any time without any consequence. Privacy: no name, phone number, email address, account number, password or OTP is collected, and responses are anonymous. Data use: responses are used only for this academic project and reported in aggregate; they are stored securely and not shared with any bank or third party. Consent: by ticking the consent box you confirm that you are 18 years of age or older and agree to take part."));
push(h2("Appendix C: Data Dictionary and Dataset"));
push(para("The dataset (data/survey_responses.csv) has one row per respondent"+(SIM?" (simulated case)":"")+". Columns: respondent_id, consent, six profile variables, five behaviour variables, and 26 item scores (SQ1-SQ4, AU1-AU4, TS1-TS4, PV1-PV3, CS1-CS4, SC1-SC3, CI1-CI4). The full data dictionary is provided in data/data_dictionary.csv. The analysis script (analysis.py) regenerates every table and figure from the dataset."));
push(h2("Appendix D: Additional Statistical Output"));
push(table("D.1", "Cross-tabulation of bank type and churn-intention category", ["Primary bank type", "Low", "Moderate", "High"], Object.entries(R.chi_bank.table).map(([k, v]) => [k, String(v.Low), String(v.Moderate), String(v.High)]), [3926, 1700, 1700, 1700], { note: `χ²(${R.chi_bank.dof}) = ${f2(R.chi_bank.chi2)}, ${fmtP(R.chi_bank.p)}.` }));
push(table("D.2", "Mean churn intention by age group", ["Age group", "n", "Mean", "SD"], Object.entries(R.anova_age.means).map(([k, v]) => [k, String(v.count), f2(v.mean), f2(v.std)]), [3926, 1700, 1700, 1700], { note: `One-way ANOVA: F = ${f2(R.anova_age.F)}, ${fmtP(R.anova_age.p)}.` }));
push(table("D.3", "Variance inflation factors (churn-intention model)", ["Predictor", "VIF"], Object.entries(R.vif).map(([k, v]) => [NAMES[k], String(v)]), [5326, 3700]));
push(h2("Appendix E: Prototype and Source Code"));
push(para(`The churn-scoring prototype (Python training and prediction scripts and an interactive HTML predictor) is available at ${REPO}. The capstone folder in the repository contains the questionnaire, Google Form script, dataset, analysis code and this report's build files.`));
push(h2("Appendix F: Mapping of Capstone Tasks to Report Sections"));
push(table("F.1", "Compliance with capstone tasks", ["Capstone task", "Where addressed"], [
  ["Task 1: FinTech context and problem definition", "Chapter 1; Chapter 2; Sections 3.1-3.3"],
  ["Task 2: Research design and data collection", "Sections 3.4-3.9; Sections 4.1-4.3; Appendices A-C"],
  ["Task 3: Data analysis and hypothesis testing", "Sections 4.4-4.7; Appendix D"],
  ["Task 4: Risk, regulatory and governance evaluation", "Section 4.8"],
  ["Task 5: Recommendations and implementation plan", "Sections 5.2-5.5"],
], [4526, 4500], { left: true }));

// ---------------- WORD COUNT ----------------
let words = 0;
const countTxt = (el) => 0;

// ---------------- FRONT MATTER (title, bonafide certificate, declaration in the institution's format) ----------------
const TITLE = "Predicting Customer Churn Intention in Digital Banking Services: An Empirical Study of Customer Behaviour and Service Experience";
const SUP = "DR E. NIRUPAMA";
const SUP_T = "Dr E. NIRUPAMA";
const cp = (runs, o = {}) => new Paragraph({ alignment: o.align || AlignmentType.CENTER, pageBreakBefore: o.pbb, spacing: { before: o.before || 0, after: o.after || 0, line: o.line, lineRule: o.line ? "auto" : undefined }, children: Array.isArray(runs) ? runs : [new TextRun({ text: runs, font: FONT, size: 24, bold: o.bold !== false, italics: !!o.italics })] });
const logo1 = new ImageRun({ type: "png", data: fs.readFileSync("logo1.png"), transformation: { width: 258, height: 61 }, altText: { title: "SSM logo", description: "Saveetha School of Management logo", name: "logo1" } });
const logo2 = new ImageRun({ type: "png", data: fs.readFileSync("logo2.png"), transformation: { width: 256, height: 56 }, altText: { title: "SIMATS logo", description: "Saveetha Institute of Medical and Technical Sciences logo", name: "logo2" } });
const F = [
  new Paragraph({ spacing: { after: 200 }, children: [logo2, tr("  "), logo1] }),
  cp("", { before: 240, after: 80 }),
  cp(`\u201C${TITLE}\u201D`, { before: 360, after: 80 }),
  cp("A CAPSTONE PROJECT REPORT", { after: 360 }),
  cp("Submitted in partial fulfilment of the requirements", { italics: true, after: 40 }),
  cp("for the course of", { italics: true, after: 40 }),
  cp("", { after: 40 }),
  cp("ME0100702 \u2013 FinTech Application in Finance", { after: 40 }),
  cp("to the award of the degree of", { italics: true }),
  cp(""),
  cp("MASTER OF BUSINESS ADMINISTRATION (M.B.A.)", { after: 40 }),
  cp("", { after: 40 }),
  cp("MBA 2025\u20132027", { after: 360 }),
  cp("Submitted by", { after: 40 }),
  cp("JAYASHEMBA S", { after: 280 }),
  cp("122501064", { after: 280 }),
  cp("Under the Supervision of", { after: 40 }),
  cp("", { after: 40 }),
  cp(SUP + ",", { line: 360 }),
  cp("Professor, Saveetha School of Management,", { line: 360 }),
  cp("", { after: 40 }),
  cp("Saveetha Institute of Medical and Technical Sciences", { after: 40 }),
  cp("Chennai \u2013 600071.", { after: 280 }),
  cp("DECEMBER 2026"),
];
const instHead = (pbb) => [
  cp("SAVEETHA SCHOOL OF MANAGEMENT", { pbb, after: 40 }),
  cp("Saveetha Institute of Medical and Technical Sciences", { after: 40 }),
  cp("Chennai \u2013 600071", { after: 280 }),
  cp("", { after: 200 }), cp("", { after: 200 }),
];
const bold = (t) => new TextRun({ text: t, font: FONT, size: 24, bold: true });
const front2 = [];
front2.push(...instHead(true));
front2.push(cp("BONAFIDE CERTIFICATE", { after: 240, line: 360 }));
front2.push(cp("", { after: 240, line: 360 }));
front2.push(cp([bold(`This is to certify that the Capstone Project entitled \u201C${TITLE}\u201D has been carried out by JAYASHEMBA S (122501064) under the supervision of ${SUP_T} Professor, and is submitted in partial fulfilment of the requirements of the course FinTech Application in Finance - ME0100702 for the award of the degree of Master of Business Administration (M.B.A.), MBA 2025\u20132027, Saveetha School of Management, Chennai.`)], { align: AlignmentType.JUSTIFIED, after: 480, line: 360 }));
const nob = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, nobs = { top: nob, bottom: nob, left: nob, right: nob };
const sc = (t, w) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders: nobs, children: t.map((x) => new Paragraph({ spacing: { after: 80 }, children: [bold(x)] })) });
front2.push(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [4000, W - 4000], rows: [new TableRow({ children: [sc([""], 4000), sc([SUP_T, "Professor", "Saveetha School of Management", "Chennai \u2013 600071."], W - 4000)] })] }));
front2.push(...instHead(true).map((p, i) => p).slice(0, 0));
front2.push(cp("SAVEETHA SCHOOL OF MANAGEMENT", { pbb: true, after: 40 }));
front2.push(cp("Saveetha Institute of Medical and Technical Sciences", { after: 40 }));
front2.push(cp("Chennai \u2013 600071", { after: 280 }));
front2.push(cp("", { after: 200 })); front2.push(cp("", { after: 200 }));
front2.push(cp("DECLARATION", { after: 240, line: 360 }));
front2.push(cp("", { after: 240, line: 360 }));
const decl2 = SIM
  ? "I declare that this report was prepared as an AI-assisted research exercise, as instructed by my faculty. The dataset used in this project is simulated; it is disclosed as such in Section 3.5 and is not presented as data collected from real respondents. All literature, software, websites and AI-assisted tools (Claude, by Anthropic) used in this project have been acknowledged in the report."
  : "I declare that the primary dataset used in this project was collected through a structured questionnaire administered by me and that it has not been fabricated, falsified or copied from another student or any other source. All literature, software, websites and AI-assisted tools used in this project have been acknowledged in the report.";
front2.push(cp([bold(`I, JAYASHEMBA S (122501064) a student of the MBA programme (2025\u20132027) at Saveetha School of Management, hereby declare that the Capstone Project Report entitled \u201C${TITLE}\u201D, submitted in partial fulfilment of the requirements of the course FinTech Application in Finance - ME0100702, is the result of my own work carried out under the guidance of ${SUP_T}, Professor.`)], { align: AlignmentType.JUSTIFIED, line: 360 }));
front2.push(cp([bold(decl2)], { align: AlignmentType.JUSTIFIED, line: 360, after: 120 }));
front2.push(cp([bold("I further declare that this report, or any part of it, has not been submitted earlier for the award of any other degree, diploma or course.")], { align: AlignmentType.JUSTIFIED, line: 360, after: 480 }));
front2.push(cp([bold("Place: Chennai")], { align: AlignmentType.LEFT, after: 120 }));
front2.push(cp([bold("Date:")], { align: AlignmentType.LEFT, after: 600 }));
front2.push(cp([bold("Signature of the Student")], { align: AlignmentType.RIGHT }));
front2.push(cp([new TextRun({ text: "JAYASHEMBA S", font: FONT, size: 24 })], { align: AlignmentType.RIGHT }));
front2.push(cp([new TextRun({ text: "122501064", font: FONT, size: 24 })], { align: AlignmentType.RIGHT }));
front2.push(frontHead("Acknowledgement"));
front2.push(para("I express my sincere gratitude to my project guide, Dr E. Nirupama, Professor, Saveetha School of Management, for the guidance, encouragement and constructive feedback given throughout this capstone project. I thank the Head of the Department and the faculty of the Saveetha School of Management for providing the opportunity and academic environment to carry out this work. " + (SIM ? "I also acknowledge the use of an AI assistant (Claude, by Anthropic) for help with the research design, code, analysis and drafting, as part of this exercise on how AI can support research. Finally," : "I am grateful to all the respondents who took time to share their experience of digital banking, and to my family and friends who helped circulate the questionnaire. Finally,") + " I acknowledge the authors, institutions and regulators whose work is cited in this report.", { before: 240, line: 420 }));
front2.push(para("JAYASHEMBA S", { align: AlignmentType.RIGHT, before: 480 }));
front2.push(frontHead("Executive Summary / Abstract"));
front2.push(...paras([
  "Digital banking in India is growing at a remarkable pace, yet switching between banks and apps costs customers very little. This study examines which aspects of service experience and customer behaviour explain, and help predict, customers' intention to leave their digital banking provider. Seven constructs were measured through a structured questionnaire: Service Quality, App Usability, Trust & Security, Perceived Value, Satisfaction, Switching Cost and Churn Intention, together with profile and behaviour variables.",
  `${SIM ? "This AI-assisted research exercise analyses a simulated dataset of " + n + " cases that mirrors the questionnaire structure; findings demonstrate the method and are not evidence about real customers. The analysis" : "Analysis of " + n + " responses"} showed high scale reliability (Cronbach's alpha ${f3(Math.min(...Object.values(al)))} to ${f3(Math.max(...Object.values(al)))}). Regression analysis found that satisfaction is driven by service quality, app usability, trust and security and perceived value (R² = ${f3(r1.r2)}), and that churn intention is explained (R² = ${f3(r2.r2)}) mainly by ${sigCI.map((k) => NAMES[k]).join(", ")}. Churn intention did not differ significantly by gender${sig(R.anova_age.p) ? "" : ", age"}${sig(R.chi_bank.p) ? "" : " or bank type"}, where tested. A ${R.ml_best.toLowerCase()} classifier predicted at-risk customers with an AUC of ${f3(ml.auc)} and was implemented as a working prototype.`,
  "The report evaluates the risks, benefits and the regulatory framework (RBI authentication and customer-protection rules, the Integrated Ombudsman Scheme, the DPDP Act, 2023 and Rules, 2025, and CERT-In directions) and offers eight evidence-based recommendations with an implementation plan and KPIs.",
  ]));
front2.push(para([B("Keywords: "), tr("customer churn, digital banking, service experience, satisfaction, trust, FinTech, India")]));
if (SIM) front2.push(para([tr("Note: all data in this report are simulated (Section 3.5); the report was prepared with AI assistance as a research exercise.", { color: "444444", size: 24, italics: true })]));

// TOC and lists (use entries collected while building body)
const tocP = [frontHead("Table of Contents")];
entries.toc.forEach((e) => tocP.push(tocLine(e.text, e.key, e.lvl)));
const lotP = [frontHead("List of Tables")];
entries.tables.forEach((e) => lotP.push(listLine(e.text, e.key)));
const lofP = [new Paragraph({ spacing: { before: 360, after: 200 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "LIST OF FIGURES", font: FONT, size: 28, bold: true })] })];
entries.figures.forEach((e) => lofP.push(listLine(e.text, e.key)));
const abbr = [["AFA", "Additional Factor of Authentication"], ["ANOVA", "Analysis of Variance"], ["API", "Application Programming Interface"], ["AUC", "Area Under the ROC Curve"], ["CERT-In", "Indian Computer Emergency Response Team"], ["DPDP", "Digital Personal Data Protection"], ["IMPS", "Immediate Payment Service"], ["KPI", "Key Performance Indicator"], ["KYC", "Know Your Customer"], ["MeitY", "Ministry of Electronics and Information Technology"], ["NPCI", "National Payments Corporation of India"], ["OTP", "One-Time Password"], ["RBI", "Reserve Bank of India"], ["RegTech", "Regulatory Technology"], ["SDG", "Sustainable Development Goal"], ["TAM", "Technology Acceptance Model"], ["UPI", "Unified Payments Interface"], ["UTAUT", "Unified Theory of Acceptance and Use of Technology"], ["VIF", "Variance Inflation Factor"]];
const abP = [frontHead("List of Abbreviations"), new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [2000, W - 2000], rows: abbr.map(([a, b]) => new TableRow({ children: [cell(a, 2000, { bold: true, size: 24 }), cell(b, W - 2000, { size: 24 })] })) })];

const footer = (fmt) => new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 24 })] })] });
const mk = (children, fmt, start, pageNo = true) => ({ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 2160, right: 1440 }, pageNumbers: { start, formatType: fmt } } }, footers: pageNo ? { default: footer(fmt) } : undefined, children });
const doc = new Document({
  creator: "JAYASHEMBA S", title: "Predicting Customer Churn Intention in Digital Banking Services",
  styles: { default: { document: { run: { font: FONT, size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 28, bold: true }, paragraph: { spacing: { before: 0, after: 240 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 24, bold: true }, paragraph: { spacing: { before: 240, after: 100 }, keepNext: true, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 24, bold: true, italics: true }, paragraph: { spacing: { before: 160, after: 80 }, keepNext: true, outlineLevel: 2 } } ] },
  numbering: { config: [{ reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }] },
  sections: [mk([...F, ...front2, ...tocP, ...lotP, ...lofP, ...abP], NumberFormat.DECIMAL, 1), mk(M, NumberFormat.DECIMAL, undefined)],
});
Packer.toBuffer(doc).then((b) => { fs.writeFileSync("Capstone_Report.docx", b); console.log("written", b.length); });
module.exports = {};
fs.writeFileSync("entries.json", JSON.stringify(entries));
