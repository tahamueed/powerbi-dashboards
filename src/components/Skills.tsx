import { useState } from "react";
import { SKILLS } from "../data";
import {
  Award,
  Cpu,
  Database,
  Terminal,
  Layers,
  Sparkles,
  Zap,
  CheckCircle2,
  ChevronRight
} from "lucide-react";

interface SkillsProps {
  theme: "dark" | "light";
}

export default function Skills({ theme }: SkillsProps) {
  const isDark = theme === "dark";
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  // Group skills by category
  const categories = ["BI Tools", "Data Engineering", "Languages & Libraries", "Methodologies"] as const;

  // Description tips for when hovered
  const getSkillTip = (name: string) => {
    switch (name) {
      case "Power BI Development":
        return "Creating complex star-schema data models, dynamic row-level security (RLS), and custom direct queries.";
      case "Microsoft Excel & VBA":
        return "Advanced VBA macros, dynamic arrays, complex multi-criteria formulas, and automated spreadsheet triggers.";
      case "Tableau Visualization":
        return "Designing storyboards, custom map layers, parameter actions, and highly responsive explore tabs.";
      case "SQL Query Optimization":
        return "Writing high-speed CTE queries, window functions, indices optimization, and database schema normalizations.";
      case "Power Query (M Code)":
        return "Advanced data wrangling, column mashups, fuzzy grouping, and building reusable M functions.";
      case "Power Pivot & DAX":
        return "Formulating high-performance measures, row-context modifiers, and intricate time-intelligence aggregates.";
      case "Python Data Analysis":
        return "Wrangling unstructured datasets, calling public API JSON responses, and building statistical models.";
      case "Pandas & NumPy":
        return "High-performance vector operations, grouping, pivoting, and merging massive flat-file datasets.";
      case "Matplotlib & Seaborn":
        return "Producing exploratory statistics graphs, correlation heatmaps, and trend distribution curves.";
      case "ETL & Star Schema":
        return "Designing robust dimensional modeling structures (Fact tables and Dimension tables) to compress refresh times.";
      case "Machine Learning (Forecasting)":
        return "Fitting linear regressions, seasonal forecasting trends, ARIMA models, and cluster segmentation analyses.";
      default:
        return "Applying rigorous statistical methodologies to guarantee business decisions have mathematical validation.";
    }
  };

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-purple/20 bg-brand-purple/5 text-brand-purple text-xs font-mono uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL SPECIFICATIONS</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Engineered Skills & Competencies
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
            A look at my technical expertise. Hover over any skill circle to inspect its specific enterprise applications.
          </p>
        </div>

        {/* Skills Grid divided by Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Block: Categorized list of skills (8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {categories.map((cat) => {
              const categorySkills = SKILLS.filter((s) => s.category === cat);
              return (
                <div
                  key={cat}
                  className={`p-6 rounded-2xl border text-left space-y-5 transition-all ${
                    isDark 
                      ? "bg-slate-900/35 border-white/5 hover:border-white/10" 
                      : "bg-white border-black/5 hover:border-black/10 shadow-sm"
                  }`}
                >
                  <h3 className="text-xs font-mono uppercase tracking-widest text-brand-cyan border-b border-white/10 pb-2 flex items-center justify-between">
                    <span>{cat}</span>
                    <Zap className="w-3.5 h-3.5 text-brand-purple" />
                  </h3>

                  <div className="space-y-4">
                    {categorySkills.map((s) => {
                      const isHovered = hoveredSkill === s.name;
                      return (
                        <div
                          key={s.name}
                          onMouseEnter={() => setHoveredSkill(s.name)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          className={`space-y-2 group p-2.5 rounded-xl transition-all ${
                            isHovered
                              ? isDark
                                ? "bg-white/5 border border-white/5"
                                : "bg-slate-50 border border-black/5"
                              : "border border-transparent"
                          }`}
                        >
                          <div className="flex justify-between items-center text-xs">
                            <span className={`font-bold ${isDark ? "text-white" : "text-slate-800"}`}>
                              {s.name}
                            </span>
                            <span className="font-mono text-brand-cyan font-bold">{s.percentage}%</span>
                          </div>

                          {/* Animated Progress Bar */}
                          <div className="w-full h-2 bg-slate-800/40 rounded-full overflow-hidden border border-white/5">
                            <div
                              style={{ width: `${s.percentage}%` }}
                              className="h-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple rounded-full transition-all duration-1000"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Block: Dynamic Circular Gauge and Hover Inspector (4 cols) */}
          <div className="lg:col-span-4 h-full">
            <div className={`p-6 rounded-2xl border text-center h-full flex flex-col justify-between relative overflow-hidden min-h-[380px] ${
              isDark ? "bg-slate-900/50 border-white/10" : "bg-white border-black/10 shadow-sm"
            }`}>
              {/* Surrounding background glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/5 blur-3xl rounded-full" />

              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Skill Inspector</span>
                  <h3 className="text-lg font-bold tracking-tight">Focus Spectrum</h3>
                </div>

                {/* Circular Gauge Render */}
                <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full">
                    {/* Background track circle */}
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke={isDark ? "#1e293b" : "#e2e8f0"} strokeWidth="8" />
                    
                    {/* Active percentage gauge */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="url(#skillsGaugeGrad)"
                      strokeWidth="8"
                      strokeDasharray="251.2"
                      strokeDashoffset={
                        hoveredSkill
                          ? 251.2 - (251.2 * (SKILLS.find((sk) => sk.name === hoveredSkill)?.percentage || 90)) / 100
                          : 251.2 - (251.2 * 94) / 100
                      }
                      strokeLinecap="round"
                      className="transition-all duration-700"
                    />
                    <defs>
                      <linearGradient id="skillsGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06B6D4" />
                        <stop offset="50%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-2xl font-extrabold block tracking-tighter">
                      {hoveredSkill
                        ? `${SKILLS.find((sk) => sk.name === hoveredSkill)?.percentage}%`
                        : "94%"}
                    </span>
                    <span className="text-[9px] uppercase font-mono tracking-wider text-gray-500">Avg Competency</span>
                  </div>
                </div>

                {/* Hover Information text */}
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-mono font-bold text-brand-cyan">
                    {hoveredSkill || "Power BI Development"}
                  </h4>
                  <p className={`text-xs leading-relaxed min-h-[60px] ${isDark ? "text-gray-400" : "text-slate-600"}`}>
                    {getSkillTip(hoveredSkill || "Power BI Development")}
                  </p>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-center space-x-1.5 text-[10px] font-mono text-gray-500 mt-6">
                <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                <span>ALL METRICS MANUALLY VERIFIED</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
