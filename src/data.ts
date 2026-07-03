import { Project, Service, Skill, Testimonial, BlogPost, FAQItem } from "./types";

export const STATS = [
  { value: 140, label: "Dashboards Built", suffix: "+", description: "Across Power BI, Excel, and Tableau" },
  { value: 45, label: "Clients Globally", suffix: "", description: "Fortune 500s, SME, and startups" },
  { value: 8, label: "Years Experience", suffix: "+", description: "In Business Intelligence & Data Science" },
  { value: 500, label: "Reports Automated", suffix: "+", description: "Bypassing manual weekly spreadsheets" },
  { value: 1200, label: "Hours Saved / Year", suffix: "+", description: "For finance, operations, and HR teams" },
  { value: 98, label: "Client Satisfaction", suffix: "%", description: "Based on final project signs-off" }
];

export const TIMELINE = [
  {
    year: "2024 - Present",
    role: "Lead Business Intelligence Architect",
    company: "Apex Analytics Group",
    description: "Architecting enterprise-scale Power BI semantic models (DAX) and SQL pipeline ingestion. Automating financial consolidated reports saving over 400 hours annually."
  },
  {
    year: "2022 - 2024",
    role: "Senior BI & Dashboard Developer",
    company: "InnoData Corp",
    description: "Designed immersive executive Tableau dashboards. Re-engineered legacy Excel systems into robust, real-time relational SQL dashboards with automatic updates."
  },
  {
    year: "2020 - 2022",
    role: "Data Analyst & Excel Automation Specialist",
    company: "Global Logistics Ltd",
    description: "Developed advanced VBA, Power Query, and Power Pivot spreadsheets. Managed ETL cleaning tasks for millions of supply chain and transit rows."
  },
  {
    year: "2018 - 2020",
    role: "Junior Data Analyst",
    company: "FinTech Solutions",
    description: "Conducted data wrangling, cleaning, and descriptive statistics using Python (Pandas/NumPy) and SQL. Built initial departmental ad-hoc KPI reports."
  }
];

export const SERVICES: Service[] = [
  {
    id: "power-bi",
    title: "Power BI Dashboard Development",
    description: "Enterprise-grade Power BI dashboards using complex DAX modeling, custom visual styling, and auto-refresh direct queries.",
    iconName: "BarChart3",
    category: "Core Solutions",
    technologies: ["Power BI", "DAX", "Power Query", "M Code"]
  },
  {
    id: "excel-design",
    title: "Excel Dashboard Design",
    description: "Dynamic spreadsheet dashboards utilizing Power Query, Power Pivot, VBA macros, and sleek visual design principles.",
    iconName: "FileSpreadsheet",
    category: "Core Solutions",
    technologies: ["Excel", "VBA", "Power Query", "Power Pivot"]
  },
  {
    id: "tableau-dev",
    title: "Tableau Dashboard Development",
    description: "Highly polished, visually engaging Tableau storyboards and functional reports with intricate parameter actions and calculations.",
    iconName: "PieChart",
    category: "Core Solutions",
    technologies: ["Tableau", "LOD Expressions", "Tableau Prep"]
  },
  {
    id: "sql-analysis",
    title: "SQL Data Analysis",
    description: "Complex query optimization, window functions, CTEs, and relational database schema design to clean and structure source data.",
    iconName: "Database",
    category: "Data Engineering",
    technologies: ["SQL Server", "PostgreSQL", "BigQuery"]
  },
  {
    id: "data-cleaning",
    title: "Data Cleaning & Prep (ETL)",
    description: "Taking messy, unstructured raw data and converting it into tidy, star-schema ready datasets using advanced pipeline protocols.",
    iconName: "CheckSquare",
    category: "Data Engineering",
    technologies: ["Python", "Pandas", "Power Query", "Alteryx"]
  },
  {
    id: "predictive-analytics",
    title: "Predictive Analytics",
    description: "Integrating light statistical forecasting models (ARIMA, linear trends) into visual dashboards to predict demand or financial churn.",
    iconName: "TrendingUp",
    category: "Specialized Reporting",
    technologies: ["Python", "SciPy", "Power BI AI Insights"]
  },
  {
    id: "executive-reporting",
    title: "Executive (C-Suite) Reporting",
    description: "High-density, low-clutter high-level summaries focusing on key strategic vectors: EBITDA, Customer Acquisition Costs, and Net Burn.",
    iconName: "Briefcase",
    category: "Specialized Reporting",
    technologies: ["Power BI", "Tableau", "Figma Design"]
  },
  {
    id: "financial-dashboarding",
    title: "Financial Dashboards",
    description: "Interactive P&L, balance sheets, and cash flow visualizations that reconcile automatically with live ERP and billing APIs.",
    iconName: "DollarSign",
    category: "Specialized Reporting",
    technologies: ["Excel", "Power BI", "SQL"]
  },
  {
    id: "sales-marketing",
    title: "Sales & Marketing BI",
    description: "Multi-channel funnel conversion, ad spend efficiency, customer lifetime value (LTV), and cohort retention models.",
    iconName: "Target",
    category: "Specialized Reporting",
    technologies: ["Tableau", "Google Analytics", "Python"]
  }
];

// All services as raw text matching user request to display in an interactive "Capability Tags" cloud
export const ALL_CAPABILITIES_LIST = [
  "Power BI Dashboard Development",
  "Excel Dashboard Design",
  "Tableau Dashboard Development",
  "SQL Data Analysis",
  "Data Cleaning",
  "Power Query",
  "Power Pivot",
  "DAX Development",
  "Business Reporting",
  "Data Visualization",
  "Interactive Reports",
  "ETL Solutions",
  "Automation",
  "Performance Dashboard",
  "Executive Dashboard",
  "Financial Dashboard",
  "Sales Dashboard",
  "HR Dashboard",
  "Marketing Dashboard",
  "Healthcare Dashboard",
  "Supply Chain Dashboard",
  "Inventory Dashboard",
  "Customer Analytics",
  "Predictive Analytics"
];

export const PROJECTS: Project[] = [
  {
    id: "sales-perf",
    title: "Global Enterprise Sales Dashboard",
    category: "Power BI",
    description: "A real-time executive-level performance suite pulling from global ERP systems, featuring automated currency conversions and predictive forecasting.",
    metrics: [
      { label: "YoY Sales Growth", value: "+24.8%", trend: "up" },
      { label: "Margin Optimisation", value: "+4.2%", trend: "up" },
      { label: "Data Pipeline Refresh", value: "3 mins", trend: "neutral" }
    ],
    tags: ["Power BI", "DAX", "SQL Server", "Star Schema"],
    imageUrl: "sales",
    liveDemoUrl: "sales-dashboard",
    features: ["Dynamic Drill-down", "Custom Territory Mapping", "Automated anomaly alerts via Power Automate"]
  },
  {
    id: "financial-planning",
    title: "Dynamic Cashflow & P&L Suite",
    category: "Excel",
    description: "Advanced financial model incorporating dynamic scenario toggles, currency conversions, and interactive sensitivity tables with instant KPI updates.",
    metrics: [
      { label: "Reporting Overhead Red.", value: "85%", trend: "up" },
      { label: "Scenario Computations", value: "<1s", trend: "up" },
      { label: "Formulas Audit Score", value: "100%", trend: "neutral" }
    ],
    tags: ["Microsoft Excel", "Power Query", "Power Pivot", "VBA"],
    imageUrl: "finance",
    liveDemoUrl: "finance-dashboard",
    features: ["Interactive Scenario Manager", "Fuzzy-matching reconciliation", "One-click automated email reporting"]
  },
  {
    id: "marketing-roi",
    title: "Tableau Marketing ROI & Attribution Tracker",
    category: "Tableau",
    description: "Polished storyboard analyzing multi-channel digital advertising campaigns. Tracks customer acquisition pathways and attribution weightings.",
    metrics: [
      { label: "ROAS Enhancement", value: "+18.2%", trend: "up" },
      { label: "CAC Tracking Error", value: "0%", trend: "neutral" },
      { label: "Visual Dashboard Loads", value: "0.8s", trend: "up" }
    ],
    tags: ["Tableau", "LOD Calculations", "Python ETL", "Figma UI Mockup"],
    imageUrl: "marketing",
    liveDemoUrl: "marketing-dashboard",
    features: ["Custom UI grid structure", "Path attribution toggles", "Campaign cohort comparative graphs"]
  },
  {
    id: "healthcare-analytics",
    title: "Interactive Patient Flow & Facility Metrics",
    category: "Power BI",
    description: "Critical operations dashboard monitoring emergency department response rates, patient triage volume, bed allocations, and staff schedules.",
    metrics: [
      { label: "Triage Bottle-neck Red.", value: "14%", trend: "up" },
      { label: "Bed Allocation Speed", value: "+30%", trend: "up" },
      { label: "Data Quality Audited", value: "99.9%", trend: "neutral" }
    ],
    tags: ["Power BI", "Power Query", "Azure SQL", "DAX variables"],
    imageUrl: "healthcare",
    liveDemoUrl: "healthcare-dashboard",
    features: ["Real-time bed utilization heatmaps", "Triage delay triggers", "Patient readmission risk predictions"]
  },
  {
    id: "inventory-supply",
    title: "Supply Chain & Inventory Optimization Hub",
    category: "Excel",
    description: "Sleek operational dashboard with automated reorder calculations, economic order quantities (EOQ) and interactive supplier risk ratings.",
    metrics: [
      { label: "Stockouts Reduced", value: "92%", trend: "up" },
      { label: "Holding Costs Saved", value: "$45k", trend: "up" },
      { label: "SKU Scenarios Modelled", value: "25,000", trend: "neutral" }
    ],
    tags: ["Microsoft Excel", "Power Query", "Dynamic Arrays", "VBA Macros"],
    imageUrl: "inventory",
    liveDemoUrl: "inventory-dashboard",
    features: ["Dynamic ABC analysis segmentation", "Auto-email purchase order requests", "Lead-time sensitivity matrix"]
  },
  {
    id: "customer-churn",
    title: "Customer Retention & Lifetime Value (LTV) engine",
    category: "SQL",
    description: "Deep SQL query stack with clean dashboard front-ends, calculating active user cohort churn tables, lifetime value, and micro-segmentations.",
    metrics: [
      { label: "Chun Rate Dropped", value: "3.5%", trend: "up" },
      { label: "SQL Execution Time", value: "2.1s", trend: "up" },
      { label: "Cohort Subscriptions", value: "480k+", trend: "neutral" }
    ],
    tags: ["PostgreSQL", "Window Functions", "Python", "Pandas Dataframe"],
    imageUrl: "customer",
    liveDemoUrl: "customer-dashboard",
    features: ["Daily/weekly cohort heat matrices", "Automated SQL data loading cron jobs", "RFM analysis clustering"]
  }
];

export const SKILLS: Skill[] = [
  { name: "Power BI Development", percentage: 95, category: "BI Tools", iconName: "BarChart3" },
  { name: "Microsoft Excel & VBA", percentage: 98, category: "BI Tools", iconName: "FileSpreadsheet" },
  { name: "Tableau Visualization", percentage: 90, category: "BI Tools", iconName: "PieChart" },
  { name: "SQL Query Optimization", percentage: 92, category: "Data Engineering", iconName: "Database" },
  { name: "Power Query (M Code)", percentage: 95, category: "Data Engineering", iconName: "GitMerge" },
  { name: "Power Pivot & DAX", percentage: 94, category: "BI Tools", iconName: "Cpu" },
  { name: "Python Data Analysis", percentage: 88, category: "Languages & Libraries", iconName: "FileCode" },
  { name: "Pandas & NumPy", percentage: 90, category: "Languages & Libraries", iconName: "Box" },
  { name: "Matplotlib & Seaborn", percentage: 85, category: "Languages & Libraries", iconName: "Layers" },
  { name: "ETL & Star Schema", percentage: 92, category: "Data Engineering", iconName: "ArrowDownUp" },
  { name: "Machine Learning (Forecasting)", percentage: 80, category: "Languages & Libraries", iconName: "BrainCircuit" },
  { name: "Descriptive Statistics", percentage: 90, category: "Methodologies", iconName: "Binary" },
  { name: "Business Intelligence", percentage: 96, category: "Methodologies", iconName: "Briefcase" },
  { name: "Data Cleaning", percentage: 97, category: "Methodologies", iconName: "Sparkles" }
];

export const TOOLS = [
  { name: "Power BI", icon: "BarChart3", category: "BI" },
  { name: "Microsoft Excel", icon: "FileSpreadsheet", category: "BI" },
  { name: "Tableau", icon: "PieChart", category: "BI" },
  { name: "SQL Server", icon: "Database", category: "Database" },
  { name: "MySQL", icon: "Database", category: "Database" },
  { name: "PostgreSQL", icon: "Database", category: "Database" },
  { name: "Python", icon: "FileCode", category: "Languages" },
  { name: "Pandas", icon: "Layers", category: "Languages" },
  { name: "NumPy", icon: "Grid", category: "Languages" },
  { name: "Matplotlib", icon: "Activity", category: "Languages" },
  { name: "Power Query", icon: "GitMerge", category: "Data Prep" },
  { name: "Power Pivot", icon: "Cpu", category: "Data Prep" },
  { name: "Azure SQL Server", icon: "Cloud", category: "Infrastructure" },
  { name: "GitHub", icon: "Github", category: "Infrastructure" },
  { name: "VS Code", icon: "Code", category: "Infrastructure" },
  { name: "Figma", icon: "PenTool", category: "Design" }
];

export const PROCESS = [
  {
    step: "01",
    title: "Requirement Gathering",
    desc: "Understanding business questions, target users, and key performance indicators (KPIs) to set precise visual metrics."
  },
  {
    step: "02",
    title: "Data Collection",
    desc: "Connecting to database clusters, flat files, APIs, or cloud platforms, establishing secure direct queries or schedules."
  },
  {
    step: "03",
    title: "Data Cleaning",
    desc: "Removing duplicates, replacing nulls, parsing datetime formats, and transforming raw logs into relational schemas via Power Query/SQL."
  },
  {
    step: "04",
    title: "Data Modeling",
    desc: "Designing highly optimized star-schemas (fact & dimension tables) to ensure lightning-fast dashboard filter speeds."
  },
  {
    step: "05",
    title: "Dashboard Design",
    desc: "Applying wireframes, professional custom color grids, visual hierarchy, and intuitive drill-down elements."
  },
  {
    step: "06",
    title: "Testing & Validation",
    desc: "Auditing metrics against financial general ledgers or row database totals to guarantee 100% calculation accuracy."
  },
  {
    step: "07",
    title: "Deployment & Training",
    desc: "Publishing reports to Power BI Service / Tableau Cloud, configuring automated refreshes, and training stakeholder teams."
  },
  {
    step: "08",
    title: "Ongoing Support",
    desc: "Monitoring report performance, updating DAX formulas as business models shift, and adding ad-hoc feature parameters."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "client-1",
    name: "Sarah Jenkins",
    role: "Chief Financial Officer",
    company: "Apex Retail Solutions",
    logo: "ApexRetail",
    comment: "Our weekly reporting package was a chaotic mess of disconnected spreadsheets. The integrated Power BI dashboard automated everything. It now takes 0 clicks, saving our finance team 35+ hours every week!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "client-2",
    name: "Marcus Thorne",
    role: "Director of Operations",
    company: "Vanguard Transit Group",
    logo: "Vanguard",
    comment: "The logistics Tableau visualization completely changed how we allocate route schedules. He identified an 18% structural routing delay, which we optimized immediately, saving thousands in fuel costs.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "client-3",
    name: "Elena Rostova",
    role: "VP of People Operations",
    company: "CloudCore Systems",
    logo: "CloudCore",
    comment: "This HR and Employee Churn dashboard allows us to track visual segments and address employee feedback issues with precise statistical backing. A masterfully crafted visual analytics solution.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export const PRICING_PLANS = [
  {
    name: "Starter BI Pack",
    price: "$1,499",
    billing: "Single Project",
    desc: "Perfect for single-department analysis, Excel conversions, or small static cleanups.",
    features: [
      "1 Dynamic Dashboard (Power BI / Excel / Tableau)",
      "Up to 3 Data Sources Cleaned",
      "Standard Star Schema Data Model",
      "Standard KPI metrics",
      "VBA/Power Query automation included",
      "2 rounds of revision revisions",
      "14 days post-delivery email support"
    ],
    cta: "Request Consultation",
    badge: "",
    color: "cyan"
  },
  {
    name: "Professional Analytics Suite",
    price: "$3,499",
    billing: "Enterprise Standard",
    desc: "The gold standard for growing enterprises needing cross-departmental dashboards and optimized databases.",
    features: [
      "Up to 3 Integrated Dashboards & Storyboards",
      "Full SQL Data Modelling & Database Setup",
      "Advanced DAX Measures & Complex Variables",
      "Interactive Drill-down & Parameter-driven visuals",
      "Automated Power BI Service Cloud Refresh setup",
      "Custom UI Design & Figma Wireframing",
      "1-hour stakeholder video training package",
      "30 days dedicated formula support"
    ],
    cta: "Request Consultation",
    badge: "Most Popular",
    color: "blue"
  },
  {
    name: "Enterprise BI Retainer",
    price: "Custom Pricing",
    billing: "Retainer Structure",
    desc: "Ideal for corporations needing continuous data leadership, dashboard optimization, and ad-hoc analysis.",
    features: [
      "Unlimited Dashboard Maintenance & Creation",
      "Full ETL Pipeline Optimization (Python / SQL)",
      "Predictive Analytics & Forecasting Integrations",
      "Direct API integrations & cloud warehouses",
      "Dedicated Slack Channel with <4hr response SLA",
      "Weekly strategic BI meeting & advisory",
      "Enterprise security rules & Row-Level Security (RLS)",
      "Ongoing continuous ad-hoc assistance"
    ],
    cta: "Contact Sales",
    badge: "C-Suite Priority",
    color: "purple"
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: "dax-optimization",
    title: "Top 5 DAX Performance Optimization Hacks in Power BI",
    excerpt: "Learn how to accelerate model refresh times and dashboard filters by converting heavy nested CALCULATE expressions into lightweight custom variables.",
    date: "June 24, 2026",
    readTime: "6 min read",
    category: "Power BI Tips",
    tags: ["Power BI", "DAX", "Performance Tuning"],
    views: 1420
  },
  {
    id: "excel-powerquery-automation",
    title: "Excel Spreadsheets: Re-engineering Legacy VBA with Power Query",
    excerpt: "Why legacy VBA spreadsheets crash and how modern Power Query pipelines can easily replicate complex automated parsing with 10x reliability.",
    date: "May 18, 2026",
    readTime: "5 min read",
    category: "Excel Tricks",
    tags: ["Microsoft Excel", "Power Query", "Data Prep"],
    views: 950
  },
  {
    id: "tableau-parameter-actions",
    title: "Tableau Design: Immersive Parameter Actions and UX Secrets",
    excerpt: "Ditch default sliders. Use advanced dashboard parameter actions, hidden drawer panels, and sleek custom Figma backgrounds to craft next-gen user interfaces.",
    date: "April 10, 2026",
    readTime: "8 min read",
    category: "Tableau Tutorials",
    tags: ["Tableau", "User Experience", "Custom Themes"],
    views: 1100
  },
  {
    id: "sql-window-functions",
    title: "Advanced SQL window functions for recursive Cohort Analysis",
    excerpt: "An in-depth breakdown of complex CTEs, DENSE_RANK, and LAG statements to produce retention matrices without melting your Postgres cluster.",
    date: "March 02, 2026",
    readTime: "7 min read",
    category: "SQL Optimization",
    tags: ["SQL Server", "PostgreSQL", "Database Architecture"],
    views: 1780
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Which BI tool should our organization choose: Power BI, Excel, or Tableau?",
    answer: "It depends heavily on your budget and infrastructure. Choose Power BI if your business resides in the Microsoft Azure ecosystem and you require strong row-level security and highly integrated semantic models. Choose Tableau if your primary focus is heavy exploratory data visualization and producing beautiful, pixel-perfect layouts. Choose Excel if you need fast, highly tactile ad-hoc spreadsheets or offline modeling.",
    category: "BI Strategy"
  },
  {
    question: "Do you sign Non-Disclosure Agreements (NDAs) before viewing our internal source databases?",
    answer: "Absolutely. 100% of my clients require severe compliance and security protocols. I regularly sign NDAs, operate on secure client VPNs, and can develop models entirely locally using scrubbed, anonymized sample mockups so that actual production database values never leave your internal servers.",
    category: "Compliance & Security"
  },
  {
    question: "How does the automatic dashboard data refresh operate once built?",
    answer: "For Power BI, I configure the Power BI On-Premises or Cloud Data Gateway to query your database cluster (such as SQL Server or Postgres) on an automated schedule (e.g. 8 times daily). For Tableau, we configure Tableau Bridge or schedules. For Excel, we connect Power Query to direct SQL connections that refresh in one click when you open the file.",
    category: "Technical Ingestion"
  },
  {
    question: "Can you optimize or debug legacy, slow dashboards created by previous analysts?",
    answer: "Yes, this is one of my core services. Many slow dashboards suffer from 'flat' tables with millions of rows instead of star-schemas, or bad nested DAX CALCULATE operations. I re-model the data into Fact & Dimension schemas and optimize calculations to drop render times from 45 seconds down to sub-second loads.",
    category: "BI Strategy"
  },
  {
    question: "What raw data formats can your pipelines ingest?",
    answer: "I handle everything: structured relational databases (SQL Server, MySQL, Postgres, Oracle), cloud warehouses (Snowflake, BigQuery, Redshift), CRM systems (Salesforce, HubSpot), standard flat files (CSV, XML, JSON, XLSX), and custom REST API web service responses using Python ingestion scripts.",
    category: "Technical Ingestion"
  }
];
