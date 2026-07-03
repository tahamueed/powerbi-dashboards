import { useState } from "react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import salesDashboardImg from "../assets/images/sales_dashboard_1783053658774.jpg";
import financeDashboardImg from "../assets/images/finance_dashboard_1783053673614.jpg";
import {
  ExternalLink,
  Layers,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  X,
  FileCode,
  Database,
  Grid,
  Sparkles,
  Search,
  Filter
} from "lucide-react";

interface PortfolioProps {
  theme: "dark" | "light";
}

export default function Portfolio({ theme }: PortfolioProps) {
  const isDark = theme === "dark";
  const [filter, setFilter] = useState<"All" | "Power BI" | "Excel" | "Tableau">("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Helper function to resolve dynamic dashboard screenshots
  const getProjectImage = (id: string) => {
    if (id === "sales-perf") return salesDashboardImg;
    if (id === "financial-planning") return financeDashboardImg;
    return null;
  };

  // Filter items
  const filteredProjects = PROJECTS.filter((proj) => {
    if (filter === "All") return true;
    return proj.category === filter;
  });

  // Category classes helper
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "Power BI":
        return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
      case "Excel":
        return "text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20";
      case "Tableau":
        return "text-brand-blue bg-brand-blue/10 border-brand-blue/20";
      case "SQL":
        return "text-brand-purple bg-brand-purple/10 border-brand-purple/20";
      default:
        return "text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20";
    }
  };

  // Mock code examples for the details modal to show real data engineering
  const getMockCode = (projId: string) => {
    switch (projId) {
      case "sales-perf":
        return `// DAX MEASURE: Cumulative YTD Sales with Parallel Period
Sales_YoY_Growth = 
VAR Current_Sales = [Total_Sales_YTD]
VAR Prior_Sales = 
    CALCULATE(
        [Total_Sales_YTD],
        PARALLELPERIOD('Calendar'[Date], -1, YEAR)
    )
RETURN
    DIVIDE(Current_Sales - Prior_Sales, Prior_Sales, 0)`;
      case "financial-planning":
        return `// Advanced Excel VBA: Dynamic Scenario Multiplier Injector
Sub InjectScenarioMultiplier(ByVal multiplier As Double)
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Model_Engine")
    
    Application.ScreenUpdating = False
    ws.Range("B5_Scenario_Cell").Value = multiplier
    ws.Calculate
    Application.ScreenUpdating = True
End Sub`;
      case "marketing-roi":
        return `// Python Pandas: Attribution Weight Ingestion Pipeline
import pandas as pd
import numpy as np

def run_attribution(clicks_df):
    # Apply time-decay model weights (30-day window)
    clicks_df['days_to_conv'] = (clicks_df['conversion_date'] - clicks_df['click_date']).dt.days
    clicks_df['decay_weight'] = np.power(2, -clicks_df['days_to_conv'] / 7)
    
    # Normalise weights
    total_weights = clicks_df.groupby('conversion_id')['decay_weight'].transform('sum')
    clicks_df['weighted_conversion'] = clicks_df['decay_weight'] / total_weights
    return clicks_df`;
      default:
        return `// SQL Query: Cohort Churn Retention Matrix
WITH cohort_sizes AS (
    SELECT cohort_month, COUNT(DISTINCT user_id) as total_users
    FROM user_cohorts
    GROUP BY 1
)
SELECT 
    c.cohort_month,
    r.retention_month_index,
    r.active_users / c.total_users::float as retention_rate
FROM cohort_sizes c
JOIN cohort_retention_counts r ON c.cohort_month = r.cohort_month`;
    }
  };

  return (
    <section id="portfolio" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-blue/20 bg-brand-blue/5 text-brand-blue text-xs font-mono uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>CASE STUDIES & DELIVERABLES</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Interactive Portfolio
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
            Inspect fully functional mock summaries of real-world enterprise dashboards engineered for maximum performance.
          </p>
        </div>

        {/* Categories Filtering Navbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-5 border-b border-white/5">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 items-center">
            <Filter className="w-4 h-4 text-gray-500 mr-1" />
            {(["All", "Power BI", "Excel", "Tableau"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4.5 py-2 rounded-xl text-xs font-medium uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  filter === cat
                    ? "bg-gradient-to-r from-brand-cyan to-brand-blue text-white shadow-lg shadow-brand-blue/15 scale-[1.02] font-bold"
                    : isDark
                    ? "bg-slate-900/60 border border-white/5 text-gray-400 hover:text-white"
                    : "bg-white border border-black/10 text-slate-600 hover:text-slate-900 shadow-sm"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-xs font-mono text-gray-500">
            Showing <span className="text-brand-cyan font-bold">{filteredProjects.length}</span> of {PROJECTS.length} Key Projects
          </div>
        </div>

        {/* Projects Grid Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6.5">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 relative group ${
                isDark 
                  ? "bg-slate-900/40 border-white/5 hover:border-brand-blue/30 hover:shadow-[0_15px_30px_rgba(59,130,246,0.1)]" 
                  : "bg-white border-black/5 hover:border-brand-blue/20 hover:shadow-[0_15px_30px_rgba(0,0,0,0.05)] shadow-sm"
              }`}
            >
              {/* Card visual banner mockup representing dashboard metrics */}
              <div className="relative h-44 bg-slate-950 flex items-center justify-center overflow-hidden border-b border-white/5">
                {getProjectImage(proj.id) ? (
                  <img
                    src={getProjectImage(proj.id)!}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/10 via-transparent to-brand-purple/10 z-0" />
                    {/* Clean, high-end abstract database visualization mockup inside card header */}
                    <div className="w-full h-full p-4 rounded-lg bg-black/40 border border-white/5 p-3 flex flex-col justify-between relative z-10 font-mono text-[9px] text-gray-500 text-left select-none">
                      <div className="flex justify-between items-center pb-2 border-b border-white/5">
                        <span className="text-brand-cyan uppercase tracking-widest font-bold">DASHBOARD_PREVIEW_NODE</span>
                        <span className="text-[8px] px-1 bg-brand-cyan/10 text-brand-cyan rounded">ONLINE</span>
                      </div>

                      {/* Micro dashboard layout */}
                      <div className="grid grid-cols-3 gap-2 py-3">
                        <div className="bg-white/5 rounded p-1 border border-white/5">
                          <span className="block text-[7px]">YTD TARGET</span>
                          <span className="text-white block font-bold text-xs">98.2%</span>
                        </div>
                        <div className="bg-white/5 rounded p-1 border border-white/5">
                          <span className="block text-[7px]">LOAD TIME</span>
                          <span className="text-brand-emerald block font-bold text-xs">0.4s</span>
                        </div>
                        <div className="bg-white/5 rounded p-1 border border-white/5">
                          <span className="block text-[7px]">REFRESHES</span>
                          <span className="text-brand-purple block font-bold text-xs">AUTO</span>
                        </div>
                      </div>

                      <div className="text-[7px] text-gray-600 flex justify-between">
                        <span>SECTOR: {proj.category.toUpperCase()}</span>
                        <span>MDL-ID: {proj.id.toUpperCase()}</span>
                      </div>
                    </div>
                  </>
                )}

                {/* Overlying Category Badge */}
                <span className={`absolute top-3.5 right-3.5 px-2.5 py-1 rounded-lg text-[9px] font-mono tracking-widest uppercase border z-20 ${getCategoryColor(proj.category)}`}>
                  {proj.category}
                </span>

                {/* Hover overlay zooming mask */}
                <div className="absolute inset-0 bg-slate-950/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="p-3 rounded-full bg-brand-blue text-white shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 cursor-pointer"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Card text content */}
              <div className="p-6 text-left space-y-4">
                <div>
                  <h3 className={`text-lg font-bold tracking-tight mb-1.5 ${isDark ? "text-white" : "text-slate-900"}`}>
                    {proj.title}
                  </h3>
                  <p className={`text-xs leading-relaxed line-clamp-2 ${isDark ? "text-gray-400" : "text-slate-600"}`}>
                    {proj.description}
                  </p>
                </div>

                {/* Project Metrics pills inside card */}
                <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-white/5">
                  {proj.metrics.map((m) => (
                    <div key={m.label} className="text-center font-mono">
                      <span className="block text-[8px] text-gray-500 uppercase tracking-wider">{m.label}</span>
                      <span className={`text-xs font-bold block mt-0.5 flex items-center justify-center space-x-0.5 ${
                        m.trend === "up" ? "text-brand-emerald" : "text-white"
                      }`}>
                        {m.trend === "up" && <TrendingUp className="w-3 h-3 text-brand-emerald shrink-0" />}
                        {m.trend === "down" && <TrendingDown className="w-3 h-3 text-red-500 shrink-0" />}
                        <span>{m.value}</span>
                      </span>
                    </div>
                  ))}
                </div>

                {/* Project tech badges */}
                <div className="flex flex-wrap gap-1.5">
                  {proj.tags.map((t) => (
                    <span
                      key={t}
                      className={`px-2 py-0.5 rounded text-[9px] font-mono tracking-wider ${
                        isDark ? "bg-slate-950 text-gray-400 border border-white/5" : "bg-slate-100 text-slate-600 border border-black/5"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card action footer */}
              <div className="p-6 pt-0 flex space-x-3.5">
                <button
                  onClick={() => setSelectedProject(proj)}
                  className={`flex-1 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider text-center border transition-all duration-200 cursor-pointer ${
                    isDark
                      ? "border-white/10 text-white bg-white/5 hover:bg-white/10"
                      : "border-black/10 text-slate-700 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  View Details
                </button>

                <button
                  onClick={() => alert(`🚀 Loading live dynamic sandbox dataset for ${proj.title}...`)}
                  className="px-4.5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider text-white bg-gradient-to-r from-brand-cyan to-brand-blue shadow transition-all duration-200 hover:opacity-90 cursor-pointer flex items-center justify-center space-x-1"
                >
                  <span>Sandbox</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Interactive Case Study Expansion Drawer Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Dark glass backdrop */}
            <div
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md cursor-pointer"
              onClick={() => setSelectedProject(null)}
            />

            {/* Modal Body */}
            <div className={`w-full max-w-3xl rounded-2xl border p-6.5 sm:p-8 relative z-10 max-h-[90vh] overflow-y-auto ${
              isDark ? "bg-slate-900 border-white/10 text-white shadow-2xl" : "bg-white border-black/10 text-slate-900 shadow-2xl"
            }`}>
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="space-y-6 text-left">
                {/* Header */}
                <div className="space-y-1">
                  <span className={`px-2.5 py-1 rounded-lg text-[9px] font-mono tracking-widest uppercase border inline-block ${getCategoryColor(selectedProject.category)}`}>
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl font-extrabold tracking-tight">{selectedProject.title}</h3>
                </div>

                {getProjectImage(selectedProject.id) && (
                  <div className="rounded-xl overflow-hidden border border-white/10 aspect-[16/10] bg-slate-950">
                    <img
                      src={getProjectImage(selectedProject.id)!}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <p className={`text-sm leading-relaxed ${isDark ? "text-gray-300" : "text-slate-600"}`}>
                  {selectedProject.description}
                </p>

                {/* Grid details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  
                  {/* Left Column: Visual Features */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-brand-cyan flex items-center space-x-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Key Functionalities</span>
                    </h4>

                    <div className="space-y-2.5">
                      {selectedProject.features.map((feat) => (
                        <div key={feat} className="flex items-start space-x-2 text-xs">
                          <CheckCircle2 className="w-4.5 h-4.5 text-brand-emerald shrink-0 mt-0.5" />
                          <span className={isDark ? "text-gray-300" : "text-slate-700"}>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-white/5 space-y-1">
                      <span className="text-[10px] font-mono text-gray-500 uppercase">Architecture focus:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tags.map((t) => (
                          <span
                            key={t}
                            className={`px-2 py-0.5 rounded text-[9px] font-mono tracking-wider ${
                              isDark ? "bg-black/40 text-gray-300 border border-white/5" : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Code Ingestion Snapshot */}
                  <div className="space-y-3.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-brand-purple flex items-center space-x-1">
                      <FileCode className="w-3.5 h-3.5" />
                      <span>Data Engineering Schema</span>
                    </h4>

                    <div className="p-4 rounded-xl bg-slate-950 border border-white/5 text-left relative">
                      <pre className="text-[9px] font-mono text-brand-cyan overflow-x-auto leading-normal whitespace-pre">
                        {getMockCode(selectedProject.id)}
                      </pre>
                      <span className="absolute bottom-2 right-2 text-[8px] font-mono text-gray-600">COMPILED_DAX_ENG</span>
                    </div>
                  </div>

                </div>

                {/* Core metrics comparison */}
                <div className={`p-4 rounded-xl border grid grid-cols-3 gap-4 text-center ${
                  isDark ? "bg-black/30 border-white/5" : "bg-slate-100 border-black/5"
                }`}>
                  {selectedProject.metrics.map((m) => (
                    <div key={m.label}>
                      <span className="text-[8px] text-gray-500 uppercase font-mono block">{m.label}</span>
                      <span className="text-lg font-bold block text-brand-cyan mt-1">{m.value}</span>
                    </div>
                  ))}
                </div>

                {/* Footer buttons */}
                <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      alert("Opening sandbox virtual container for live exploratory slicing...");
                    }}
                    className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple text-center text-xs font-bold uppercase tracking-widest text-white shadow-lg focus:outline-none cursor-pointer"
                  >
                    Launch Live Analytics Sandbox
                  </button>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className={`px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest border transition-colors cursor-pointer ${
                      isDark
                        ? "border-white/10 text-white hover:bg-white/5"
                        : "border-black/10 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Close
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
