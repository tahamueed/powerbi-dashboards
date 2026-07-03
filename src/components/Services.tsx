import { useState } from "react";
import { SERVICES, ALL_CAPABILITIES_LIST } from "../data";
import {
  BarChart3,
  FileSpreadsheet,
  PieChart,
  Database,
  CheckSquare,
  TrendingUp,
  Briefcase,
  DollarSign,
  Target,
  Sparkles,
  GitMerge,
  Cpu,
  Boxes,
  HeartPulse,
  Truck,
  Users,
  Activity,
  Workflow,
  ChevronRight
} from "lucide-react";

interface ServicesProps {
  theme: "dark" | "light";
}

export default function Services({ theme }: ServicesProps) {
  const isDark = theme === "dark";
  const [selectedCapability, setSelectedCapability] = useState<string>("Power BI Dashboard Development");

  // Icon mapping helper
  const getIcon = (name: string) => {
    switch (name) {
      case "BarChart3":
        return <BarChart3 className="w-6 h-6" />;
      case "FileSpreadsheet":
        return <FileSpreadsheet className="w-6 h-6" />;
      case "PieChart":
        return <PieChart className="w-6 h-6" />;
      case "Database":
        return <Database className="w-6 h-6" />;
      case "CheckSquare":
        return <CheckSquare className="w-6 h-6" />;
      case "TrendingUp":
        return <TrendingUp className="w-6 h-6" />;
      case "Briefcase":
        return <Briefcase className="w-6 h-6" />;
      case "DollarSign":
        return <DollarSign className="w-6 h-6" />;
      case "Target":
        return <Target className="w-6 h-6" />;
      default:
        return <Activity className="w-6 h-6" />;
    }
  };

  // Capability specific details mapping
  const getCapabilityDetail = (cap: string) => {
    switch (cap) {
      case "Power BI Dashboard Development":
        return {
          desc: "Full-lifecycle building from relational databases or API feeds to dynamic cloud semantic models.",
          tools: "Power BI Desktop, DAX, M Query, Power BI Gateway",
          standardKPI: "EBITDA, ARR, Customer Acquisition Costs, Operational Net Burn"
        };
      case "Excel Dashboard Design":
        return {
          desc: "Clean desktop dashboards utilizing Power Query, VBA scripting automation, and standard pivots.",
          tools: "MS Excel, VBA, Power Pivot, Array Formulas",
          standardKPI: "Sales Growth, Department Budget variance, Inventory Stockouts"
        };
      case "Tableau Dashboard Development":
        return {
          desc: "Sleek, visual storyboards utilizing custom parameters, LOD calculations, and rich presentation maps.",
          tools: "Tableau Cloud, LOD Expressions, Tableau Prep Builder",
          standardKPI: "Conversion funnel drop-off, geographic regional penetration"
        };
      case "SQL Data Analysis":
        return {
          desc: "Parsing relational DB nodes to extract cohort statistics, window-ranking performance, and raw aggregation.",
          tools: "SQL Server, PostgreSQL, BigQuery, Snowflake",
          standardKPI: "SQL query refresh optimization, database connection latency"
        };
      case "Data Cleaning":
      case "ETL Solutions":
        return {
          desc: "Removing duplicates, managing null-propagation, establishing star-schema logic, and normalizing messy text.",
          tools: "Python Pandas, Alteryx, Power Query, SQL CTEs",
          standardKPI: "Data extraction integrity score, script compile speed"
        };
      case "DAX Development":
        return {
          desc: "Advanced measures, custom variables, CALCULATE modifications, and complex time-intelligence queries.",
          tools: "DAX Studio, Tabular Editor, ALM Toolkit",
          standardKPI: "Dashboard calculation speed, refresh compression ratios"
        };
      case "Power Query":
      case "Power Pivot":
        return {
          desc: "Structuring complex data joins, custom column formulas, and establishing optimized schemas inside Excel or Power BI.",
          tools: "M Code, Star Schema modeling, Data Mashups",
          standardKPI: "Memory footprint compression, table compression"
        };
      case "Financial Dashboard":
        return {
          desc: "Live P&L statement, balance sheet tracking, and cash runway projections connected with billing databases.",
          tools: "Power BI, Excel, QuickBooks API, Stripe",
          standardKPI: "Operating Cashflow, Debtors ledger days outstanding, Net profit margin"
        };
      case "HR Dashboard":
        return {
          desc: "Tracking team retention risk, performance evaluations, employee feedback sentiment, and hiring funnels.",
          tools: "Tableau, Workday, BambooHR API, Python NLP",
          standardKPI: "Active attrition rate, Time-to-hire, Employee Net Promoter Score"
        };
      case "Healthcare Dashboard":
        return {
          desc: "Patient emergency wait metrics, nurse allocations, bed utilization rates, and regulatory healthcare metrics.",
          tools: "Power BI, HL7 Data, SQL Server, HIPAA-Scrubbed Warehouses",
          standardKPI: "Emergency room triage delay, readmission rates, staff shift ratios"
        };
      case "Supply Chain Dashboard":
      case "Inventory Dashboard":
        return {
          desc: "Monitoring SKU turnover, storage holding overheads, and shipping delay maps across global routes.",
          tools: "Excel, Tableau, SAP, Oracle SCM Ingestion",
          standardKPI: "Inventory Turnover Ratio, Stockout occurrences, Supplier fulfillment speed"
        };
      case "Customer Analytics":
        return {
          desc: "Cohort retention grids, customer lifetime value models, and RFM marketing database segmentation.",
          tools: "Python, PostgreSQL, Power BI",
          standardKPI: "Customer Lifetime Value (LTV), Monthly Active Churn, Cohort Retention %"
        };
      case "Predictive Analytics":
        return {
          desc: "Integrating regression analysis, seasonal smoothing (Holt-Winters), or ARIMA projections directly into visuals.",
          tools: "Python, Statsmodels, Power BI AI visual forecast",
          standardKPI: "Mean Absolute Percentage Error (MAPE), forecast confidence levels"
        };
      default:
        return {
          desc: "Custom business intelligence planning, aligning technology stacks with departmental visual goals.",
          tools: "Figma, SQL, BI Visual Standards",
          standardKPI: "Stakeholder active dashboard usage, report load latency"
        };
    }
  };

  const selectedCapDetails = getCapabilityDetail(selectedCapability);

  return (
    <section id="services" className="py-24 relative z-10 bg-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SOLUTIONS & ARCHITECTURE</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Business Intelligence Services
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
            Deploying responsive, beautiful, enterprise-scale analytics frameworks that save hundreds of hours annually.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {SERVICES.map((serv) => (
            <div
              key={serv.id}
              className={`p-6 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 relative group overflow-hidden ${
                isDark 
                  ? "bg-slate-900/45 border-white/5 hover:border-brand-cyan/30 hover:shadow-[0_15px_30px_rgba(6,182,212,0.1)] hover:translate-y-[-2px]" 
                  : "bg-white border-black/5 hover:border-brand-blue/30 hover:shadow-[0_15px_30px_rgba(59,130,246,0.05)] hover:translate-y-[-2px] shadow-sm"
              }`}
            >
              {/* Floating ambient glow node */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-brand-cyan/5 to-brand-purple/5 blur-xl group-hover:scale-150 transition-all duration-500 rounded-full" />

              <div>
                {/* Visual Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border transition-all duration-300 ${
                  isDark
                    ? "bg-slate-950/80 border-white/10 text-brand-cyan group-hover:border-brand-cyan group-hover:text-white"
                    : "bg-slate-100 border-black/10 text-brand-blue group-hover:border-brand-blue group-hover:text-brand-blue"
                }`}>
                  {getIcon(serv.iconName)}
                </div>

                <h3 className={`text-lg font-bold tracking-tight mb-2.5 ${isDark ? "text-white" : "text-slate-900"}`}>
                  {serv.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${isDark ? "text-gray-400" : "text-slate-600"}`}>
                  {serv.description}
                </p>
              </div>

              {/* Technologies Pill Row */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                {serv.technologies.map((t) => (
                  <span
                    key={t}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wider ${
                      isDark ? "bg-slate-950 text-gray-400 border border-white/5" : "bg-slate-100 text-slate-600 border border-black/5"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Special Feature: FULL SERVICE CAPABILITIES DIRECTORY */}
        <div className={`rounded-2xl border p-6 sm:p-8 text-left relative overflow-hidden ${
          isDark 
            ? "bg-slate-900/30 border-white/5 shadow-inner" 
            : "bg-slate-100/60 border-black/5 shadow-inner"
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Box: Full list of 24 capabilities */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-brand-purple block">Full Service Directory</span>
                <h3 className={`text-xl font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                  Explore Capabilities Spectrum
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Click any of the 24 key BI capabilities to review its operational stack, tools, and strategic KPIs:
                </p>
              </div>

              {/* Tag Cloud */}
              <div className="flex flex-wrap gap-1.5 max-h-[280px] overflow-y-auto pr-2 p-1 border border-white/5 rounded-xl">
                {ALL_CAPABILITIES_LIST.map((cap) => {
                  const isSelected = selectedCapability === cap;
                  return (
                    <button
                      key={cap}
                      onClick={() => setSelectedCapability(cap)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium uppercase tracking-wider text-left transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-gradient-to-r from-brand-cyan to-brand-blue text-white shadow-md font-bold scale-[1.02]"
                          : isDark
                          ? "bg-slate-950/60 border border-white/5 text-gray-400 hover:text-white hover:border-white/10"
                          : "bg-white border border-black/10 text-slate-600 hover:text-slate-900 hover:border-black/20 shadow-sm"
                      }`}
                    >
                      {cap}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Box: Dynamic Walkthrough Details */}
            <div className="lg:col-span-5 h-full">
              <div className={`p-5 rounded-xl border h-full flex flex-col justify-between relative overflow-hidden ${
                isDark ? "bg-black/40 border-white/5" : "bg-white border-black/5 shadow-sm"
              }`}>
                {/* Glow decor node */}
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-brand-cyan/10 rounded-full blur-xl pointer-events-none" />

                <div className="space-y-4.5">
                  <div className="flex items-center space-x-2 pb-2.5 border-b border-white/10">
                    <div className="p-1.5 rounded-lg bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20">
                      <Workflow className="w-4 h-4" />
                    </div>
                    <span className={`text-xs font-bold tracking-wider uppercase font-mono ${isDark ? "text-white" : "text-slate-800"}`}>
                      Operational Profile
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-extrabold text-brand-cyan mb-1 uppercase tracking-wider">
                      {selectedCapability}
                    </h4>
                    <p className={`text-xs leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
                      {selectedCapDetails.desc}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Core Pipeline Tools:</span>
                      <span className={`font-mono font-bold block mt-0.5 ${isDark ? "text-gray-300" : "text-slate-700"}`}>
                        {selectedCapDetails.tools}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Standard KPI Audits:</span>
                      <span className={`font-mono block font-bold text-brand-purple mt-0.5`}>
                        {selectedCapDetails.standardKPI}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 mt-5 flex justify-between items-center text-[10px] font-mono text-gray-500">
                  <span>Calculated with 100% Star-Schema</span>
                  <span className="text-brand-cyan flex items-center space-x-1">
                    <span>Active Specialty</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
