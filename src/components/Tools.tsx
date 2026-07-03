import { TOOLS } from "../data";
import {
  BarChart3,
  FileSpreadsheet,
  PieChart,
  Database,
  FileCode,
  Layers,
  Grid,
  Activity,
  GitMerge,
  Cpu,
  Cloud,
  Github,
  Code,
  PenTool,
  Sparkles,
  ServerCrash
} from "lucide-react";

interface ToolsProps {
  theme: "dark" | "light";
}

export default function Tools({ theme }: ToolsProps) {
  const isDark = theme === "dark";

  // Map icon strings to Lucide components
  const getToolIcon = (name: string) => {
    switch (name) {
      case "BarChart3":
        return <BarChart3 className="w-5 h-5 text-yellow-400" />;
      case "FileSpreadsheet":
        return <FileSpreadsheet className="w-5 h-5 text-brand-emerald" />;
      case "PieChart":
        return <PieChart className="w-5 h-5 text-brand-blue" />;
      case "Database":
        return <Database className="w-5 h-5 text-brand-purple" />;
      case "FileCode":
        return <FileCode className="w-5 h-5 text-brand-cyan" />;
      case "Layers":
        return <Layers className="w-5 h-5 text-pink-400" />;
      case "Grid":
        return <Grid className="w-5 h-5 text-blue-400" />;
      case "Activity":
        return <Activity className="w-5 h-5 text-orange-400" />;
      case "GitMerge":
        return <GitMerge className="w-5 h-5 text-red-400" />;
      case "Cpu":
        return <Cpu className="w-5 h-5 text-brand-purple" />;
      case "Cloud":
        return <Cloud className="w-5 h-5 text-sky-400" />;
      case "Github":
        return <Github className="w-5 h-5 text-white" />;
      case "Code":
        return <Code className="w-5 h-5 text-indigo-400" />;
      case "PenTool":
        return <PenTool className="w-5 h-5 text-brand-purple" />;
      default:
        return <Sparkles className="w-5 h-5 text-brand-cyan" />;
    }
  };

  // Brief description mapping of how the tool fits into the pipeline
  const getToolUsage = (name: string) => {
    switch (name) {
      case "Power BI":
        return "Core enterprise reporting, interactive semantic modeling, Row Level Security, and mobile optimization.";
      case "Microsoft Excel":
        return "VBA automations, pivot analytical layouts, Power Query pipelines, and departmental budget scenarios.";
      case "Tableau":
        return "Exploratory statistics storyboards, parameters mapping, geographic routes, and slide presentation dashboards.";
      case "SQL Server":
      case "MySQL":
      case "PostgreSQL":
        return "Writing highly optimized CTE queries, complex views, and indexing configurations for source relational data.";
      case "Python":
        return "Wrangling messy unstructured files, requesting REST APIs, and automating cron tasks on server clusters.";
      case "Pandas":
        return "Ingesting and parsing millions of lines of flat CSV logs into clean structures.";
      case "NumPy":
        return "Conducting matrix calculations, statistical forecast curves, and polynomial trends.";
      case "Matplotlib":
        return "Exploratory statistics distribution charts and correlation heatmaps.";
      case "Power Query":
        return "Advanced data cleanups, fuzzy match groupings, and creating modular M code scripts.";
      case "Power Pivot":
        return "Establishing star schema relations and writing optimized, fast-refresh DAX measures.";
      case "Azure SQL Server":
        return "Ingesting cloud-native databases and linking secure gateways for scheduled reports.";
      case "GitHub":
        return "Version control for database schemas, documentation, and Python extraction scripts.";
      case "VS Code":
        return "Primary IDE for writing Python ingestion scripts, Drizzle/SQL migrations, and Markdown documentation.";
      default:
        return "Figma design systems for creating wireframe visual grids, custom icons, and dashboard layouts.";
    }
  };

  return (
    <section id="tools" className="py-24 relative z-10 bg-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ENTERPRISE TECH STACK</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Analytics Tools Ecosystem
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
            I utilize a suite of industry-standard BI, database, and programming utilities to design and deploy highly secure, robust, and scalable solutions.
          </p>
        </div>

        {/* Tools Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {TOOLS.map((t) => (
            <div
              key={t.name}
              className={`p-5 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 relative group overflow-hidden ${
                isDark 
                  ? "bg-slate-900/40 border-white/5 hover:border-brand-cyan/30 hover:shadow-[0_12px_25px_rgba(6,182,212,0.05)] hover:translate-y-[-2px]" 
                  : "bg-white border-black/5 hover:border-brand-blue/20 hover:shadow-[0_12px_25px_rgba(59,130,246,0.03)] hover:translate-y-[-2px] shadow-sm"
              }`}
            >
              {/* Floating ambient glow node */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-tr from-brand-cyan/5 to-brand-purple/5 blur-lg group-hover:scale-150 transition-all duration-500 rounded-full" />

              <div className="space-y-4 relative z-10">
                {/* Visual Icon */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                  isDark ? "bg-slate-950/60 border-white/10" : "bg-slate-100 border-black/10"
                }`}>
                  {getToolIcon(t.icon)}
                </div>

                <div>
                  <h3 className={`text-sm font-bold tracking-tight mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                    {t.name}
                  </h3>
                  <span className="text-[9px] uppercase tracking-wider font-mono text-gray-500 block">
                    Category: {t.category}
                  </span>
                </div>

                <p className="text-[11px] leading-relaxed text-gray-500">
                  {getToolUsage(t.name)}
                </p>
              </div>

              {/* Verified Badge */}
              <div className="pt-3 border-t border-white/5 mt-4 text-[9px] font-mono text-gray-600 flex items-center space-x-1 uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan block shrink-0" />
                <span>Production Standard</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
