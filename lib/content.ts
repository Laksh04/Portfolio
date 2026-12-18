/**
 * All site copy lives here. Edit text, links and projects in this file —
 * the components only handle layout.
 */

export const site = {
  url: "https://laksh-self.vercel.app",
  name: "Laksh Shrivastava",
  firstName: "Laksh",
  role: "Sr. Data Engineer & AI/ML Engineer",
  roleShort: "Data & AI/ML Engineer",
  location: "Noida, India",
  timeZone: "Asia/Kolkata",
  email: "lshrivastava0909@gmail.com",
  linkedin: "https://www.linkedin.com/in/lakshshrivastava/",
  github: "https://github.com/Laksh04",
  resume: "/Laksh_Shrivastava_Resume.pdf",
  status: "Open to conversations",
  now: "Building SKU-level demand forecasting for Dabur",
  description:
    "Sr. Data Engineer & AI/ML Engineer with 1.5+ years shipping data pipelines, demand forecasting models and LLM products for Reckitt, Dabur, Del Monte and Hero MotoCorp.",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Toolkit", href: "#toolkit" },
];

export const hero = {
  intro:
    "I’m Laksh. For the past 1.5+ years I’ve designed the pipelines, forecasting models and LLM products behind sales and supply decisions at Reckitt, Dabur, Del Monte and Hero MotoCorp.",
};

export const marquee = [
  "Data pipelines",
  "LLM agents",
  "Demand forecasting",
  "Text-to-DAX",
  "Computer vision",
  "Apache Airflow",
  "Kafka",
  "Azure",
  "SAP HANA",
  "LightGBM",
];

export const about = {
  statement: [
    { t: "I work where data engineering meets applied ML. " },
    { t: "On a normal day I’ll wire SAP HANA into a warehouse, ", muted: true },
    { t: "backtest a quantile model, ", muted: true },
    { t: "and make sure an LLM ", muted: true },
    { t: "never invents a number.", serif: true },
  ],
  stats: [
    { value: "1.5+", unit: "yrs", label: "Shipping data & ML to production" },
    { value: "4", unit: "", label: "Enterprise clients across FMCG & auto" },
    { value: "Days→Hrs", unit: "", label: "Data latency after the multi-ERP rebuild" },
  ],
  principles: [
    {
      title: "Numbers come from the model, not the LLM.",
      body: "In MetaBot the language model plans the query and explains the result. Every figure is computed by Power BI.",
    },
    {
      title: "Backtest before you believe.",
      body: "Chronological splits, rolling-origin backtests and leakage tests run before a forecast ever reaches a planner.",
    },
    {
      title: "Automate the boring pull.",
      body: "If someone exports the same SAP report every morning, it should be a scheduled, audited pipeline instead.",
    },
  ],
};

export type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  client: string;
  year: string;
  discipline: string;
  summary: string;
  built: string[];
  metrics?: { value: string; label: string }[];
  stack: string[];
  visual: "metabot" | "forecast" | "shelf" | "pipeline" | "portal";
};

export const projects: Project[] = [
  {
    id: "metabot",
    index: "01",
    title: "MetaBot",
    subtitle: "AI sales analytics chatbot on Power BI + Azure OpenAI",
    client: "Reckitt",
    year: "2026 — Present",
    discipline: "GenAI · LLM agents",
    summary:
      "Sales teams ask questions in plain English. MetaBot writes DAX against Reckitt’s live Power BI model and explains what came back. Every figure comes from the model: the LLM plans the query and narrates the answer, nothing more.",
    built: [
      "Multi-stage pipeline: LLM intent and entity extraction, then fuzzy matching of brands, SKUs and distributors",
      "Dashboard-aware query planning, few-shot DAX generation and validation guards with automatic repair",
      "An analyst agent that explains month-on-month swings and target gaps with computed drivers",
      "Evaluated on an auto-generated golden test set with a held-out split",
    ],
    metrics: [
      { value: "~$0.01", label: "Cost per query" },
      { value: "80%", label: "Prompt-cache reuse" },
    ],
    stack: ["Azure OpenAI", "FastAPI", "React", "Power BI", "DAX"],
    visual: "metabot",
  },
  {
    id: "forecast",
    index: "02",
    title: "Demand Forecasting",
    subtitle: "PAN-India, SKU-level forecasting for supply planning",
    client: "Dabur",
    year: "2026 — Present",
    discipline: "Machine learning · Time series",
    summary:
      "Forecasts every SKU across India on 7, 14 and 30-day horizons, with P10 / P50 / P90 intervals, so planners see the likely range and not just one number.",
    built: [
      "LightGBM quantile models benchmarked against SARIMA and naive baselines",
      "Chronological splits and rolling-origin backtesting",
      "An 85-feature store with weather, calendar, price and promotion drivers",
      "Leakage-detection tests, SHAP explanations and a what-if simulator, served via FastAPI and Streamlit",
    ],
    metrics: [
      { value: "85", label: "Engineered features" },
      { value: "P10–P90", label: "Prediction intervals" },
    ],
    stack: ["LightGBM", "statsmodels", "SHAP", "FastAPI", "Streamlit", "pytest"],
    visual: "forecast",
  },
  {
    id: "shelf",
    index: "03",
    title: "Shelf Compliance",
    subtitle: "Computer vision that audits retail shelves from field photos",
    client: "Del Monte",
    year: "2026",
    discipline: "Computer vision",
    summary:
      "Scores in-store merchandising compliance straight from field photos pulled from Bizom and AWS S3, so nobody has to eyeball thousands of shelf images.",
    built: [
      "CV pipeline: OpenCV preprocessing, CLIP embeddings, EasyOCR and Tesseract",
      "Fuzzy matching from OCR text to the SKU master",
      "Benchmarked managed vision APIs against the open-source stack; the open-source design was approved for build-out",
    ],
    metrics: [{ value: "Zero", label: "Licence cost" }],
    stack: ["OpenCV", "CLIP", "EasyOCR", "Tesseract", "AWS S3"],
    visual: "shelf",
  },
  {
    id: "pipeline",
    index: "04",
    title: "Multi-ERP Data Platform",
    subtitle: "SAP HANA, Bizom and Vehiculum in one warehouse, plus the L34 stock movement system",
    client: "Del Monte · Hero MotoCorp",
    year: "2024 — Present",
    discipline: "Data engineering",
    summary:
      "Unified three source systems into one warehouse and replaced manual daily report pulls with scheduled, audited pipelines.",
    built: [
      "Automated SAP extractions (FBL3H, ZSALES_REGISTER, ZDEL_SO, MM60) and Bizom CRM reports",
      "Airflow and Kafka pipelines into Azure / SQL Server with delta loads and audit trails",
      "L34: tracks inbound, outbound and inter-plant stock across two plants, with automated Excel distribution",
    ],
    metrics: [
      { value: "Days → hours", label: "Data latency" },
      { value: "3 → 1", label: "Source systems, one warehouse" },
    ],
    stack: ["Python", "Airflow", "Kafka", "SAP HANA", "SQL Server", "Azure"],
    visual: "pipeline",
  },
  {
    id: "portal",
    index: "05",
    title: "Symnax Portal",
    subtitle: "HR, payroll and Scrum: built, deployed and run end to end",
    client: "Symnax Analytics · Internal",
    year: "2025 — Present",
    discipline: "Full-stack",
    summary:
      "The company’s internal operating system: Scrum tasks, leave, reimbursements, payroll runs, payslips, documents and policies, all behind role-based access.",
    built: [
      "React, Node.js / Express and MongoDB with role-based access control",
      "Scheduled emails for leave summaries, holidays and birthdays",
      "Runs on an Azure Windows VM behind Caddy HTTPS, with scheduled start/stop and daily MongoDB backups",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Azure", "Caddy"],
    visual: "portal",
  },
];

export const webtalker = {
  index: "06",
  title: "WebTalker",
  tagline: "Chat with any website.",
  kind: "Open source · Personal build",
  summary:
    "Paste a URL and ask it anything. WebTalker reads the site, indexes it in a vector store and lets Llama 3.3 70B answer from what it actually found there.",
  points: [
    {
      label: "Retrieval",
      body: "LangChain loads the page and splits it into chunks; HuggingFace sentence-transformer embeddings go into a Chroma vector store for semantic search.",
    },
    {
      label: "Reasoning",
      body: "Llama 3.3 70B Versatile, served on Groq for fast inference, answers from the retrieved context. A history-aware retriever keeps follow-up questions on track.",
    },
    {
      label: "Interface",
      body: "A Streamlit app for real-time conversation: drop a URL in the sidebar and start asking.",
    },
  ],
  flow: ["Website URL", "Load & chunk", "HF embeddings", "Chroma", "Llama 3.3 · Groq", "Answer"],
  stack: ["Llama 3.3 70B", "Groq", "LangChain", "RAG", "HuggingFace", "ChromaDB", "Streamlit"],
  demo: "https://webtalker--using-llama-3-zet6lw3iadkacuvv6np9jq.streamlit.app/",
  source: "https://github.com/Laksh04/WebTalker--Using-LLAMA-3",
  image: "/work/webtalker.png",
};

export const experience = [
  {
    period: "Oct 2025 — Present",
    role: "Sr. Data Engineer & AI/ML Engineer",
    org: "Symnax Analytics",
    place: "Noida / Gurugram",
    clients: "Reckitt · Dabur · Del Monte · Hero MotoCorp",
    points: [
      "Own data and AI/ML delivery across FMCG and manufacturing clients, from requirements to production.",
      "Lead a team of data engineers on client pipelines and set engineering standards adopted across the analytics team.",
      "Design and build GenAI and ML solutions: LLM analytics chatbots, demand forecasting and computer vision.",
      "Work directly with client stakeholders to gather requirements, present results and align delivery timelines.",
    ],
  },
  {
    period: "Apr 2025 — Sep 2025",
    role: "Data Engineer",
    org: "Symnax Analytics",
    place: "Noida / Gurugram",
    clients: "Del Monte · Hero MotoCorp",
    points: [
      "Built and maintained Python ETL pipelines loading SAP, Bizom and ERP data into SQL Server.",
      "Automated SAP GUI and Bizom CRM report extraction with VBScript and Selenium, ending manual daily report pulls.",
      "Managed scheduled loads, validation and retention for sales, orders, attendance and outlet-visit data.",
    ],
  },
  {
    period: "2020 — 2024",
    role: "B.Tech, Electronics & Communication",
    org: "Sage University",
    place: "Indore",
    clients: "CGPA 8.0",
    points: [],
  },
];

export const toolkit = [
  {
    group: "GenAI & NLP",
    items: ["Azure OpenAI", "LLM agents", "Text-to-DAX", "RAG", "LangChain", "Embeddings", "Prompt engineering", "OCR"],
  },
  {
    group: "Machine learning",
    items: ["Time-series forecasting", "LightGBM", "Quantile regression", "SARIMA", "scikit-learn", "SHAP", "Feature engineering"],
  },
  {
    group: "Data & cloud",
    items: ["Apache Airflow", "Kafka", "ETL / ELT", "Azure Data Factory", "Synapse", "Azure SQL", "AWS S3", "Docker"],
  },
  {
    group: "Databases & ERP",
    items: ["SQL Server", "PostgreSQL", "MongoDB", "SAP HANA", "SAP GUI scripting", "Bizom", "Vehiculum"],
  },
  {
    group: "Vision",
    items: ["OpenCV", "CLIP", "EasyOCR", "Tesseract"],
  },
  {
    group: "MLOps",
    items: ["Backtesting", "Model registry", "FastAPI serving", "Streamlit", "pytest"],
  },
  {
    group: "BI & web",
    items: ["Power BI", "Tableau", "React", "Node.js / Express", "REST APIs", "Selenium"],
  },
  {
    group: "Languages",
    items: ["Python", "SQL", "JavaScript", "VBScript", "PowerShell"],
  },
];
