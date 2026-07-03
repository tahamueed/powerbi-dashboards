import { useState } from "react";
import { PROCESS } from "../data";
import {
  Workflow,
  Sparkles,
  FileCode,
  ArrowRight,
  Database,
  Grid,
  CheckCircle2,
  Trash2,
  ListFilter
} from "lucide-react";

interface WorkProcessProps {
  theme: "dark" | "light";
}

export default function WorkProcess({ theme }: WorkProcessProps) {
  const isDark = theme === "dark";

  // Data Cleaning Simulator State
  const [cleaningExecuted, setCleaningExecuted] = useState<boolean>(false);
  const [messyData, setMessyData] = useState([
    { id: 1, name: "S. Jenkins", email: "  sjenkins@apex.com ", sales: "$12,450.00", date: "2026/06/24", hasNull: false },
    { id: 2, name: "NULL_ENTRY", email: "mthorne@vanguard.com", sales: "$8,900.50", date: "05-18-2026", hasNull: true },
    { id: 3, name: "S. Jenkins", email: "  sjenkins@apex.com ", sales: "$12,450.00", date: "2026/06/24", isDuplicate: true },
    { id: 4, name: "Elena R.", email: "erostova@cloud.org", sales: "ERROR_VAL", date: "04/10/2026", hasNull: false }
  ]);

  const triggerDataCleanRoutine = () => {
    setCleaningExecuted(true);
    // Simulate data normalisation
    const cleaned = [
      { id: 1, name: "Sarah Jenkins", email: "sjenkins@apex.com", sales: "$12,450", date: "2026-06-24", status: "Cleaned" },
      { id: 2, name: "Marcus Thorne", email: "mthorne@vanguard.com", sales: "$8,901", date: "2026-05-18", status: "Null Resolved" },
      { id: 4, name: "Elena Rostova", email: "erostova@cloud.org", sales: "$0", date: "2026-04-10", status: "Errors Zeroed" }
    ];
    // We update simulated view
    setTimeout(() => {
      setMessyData(cleaned as any);
    }, 1200);
  };

  const resetDataCleanRoutine = () => {
    setCleaningExecuted(false);
    setMessyData([
      { id: 1, name: "S. Jenkins", email: "  sjenkins@apex.com ", sales: "$12,450.00", date: "2026/06/24", hasNull: false },
      { id: 2, name: "NULL_ENTRY", email: "mthorne@vanguard.com", sales: "$8,900.50", date: "05-18-2026", hasNull: true },
      { id: 3, name: "S. Jenkins", email: "  sjenkins@apex.com ", sales: "$12,450.00", date: "2026/06/24", isDuplicate: true },
      { id: 4, name: "Elena R.", email: "erostova@cloud.org", sales: "ERROR_VAL", date: "04/10/2026", hasNull: false }
    ] as any);
  };

  return (
    <section id="process" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xs font-mono uppercase tracking-wider">
            <Workflow className="w-3.5 h-3.5" />
            <span>METRIC LIFECYCLE</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Work Process & Methodology
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
            An 8-step deployment pipeline designed to ensure data validity, structural performance, and absolute stakeholder alignment.
          </p>
        </div>

        {/* 8-Step Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {PROCESS.map((p, idx) => (
            <div
              key={p.step}
              className={`p-6 rounded-2xl border text-left flex flex-col justify-between relative group overflow-hidden ${
                isDark 
                  ? "bg-slate-900/40 border-white/5 hover:border-brand-purple/30" 
                  : "bg-white border-black/5 hover:border-brand-blue/30 shadow-sm"
              }`}
            >
              {/* Connector line overlay for visual continuity */}
              {idx < 7 && (
                <div className="hidden lg:block absolute top-1/2 right-[-24px] w-12 h-[1.5px] bg-gradient-to-r from-brand-cyan/30 to-transparent z-0 pointer-events-none" />
              )}

              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-blue font-mono">
                    {p.step}
                  </span>
                  <span className="text-[10px] font-mono text-gray-500 uppercase">Step node</span>
                </div>

                <h3 className={`text-base font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                  {p.title}
                </h3>

                <p className="text-xs leading-relaxed text-gray-500">
                  {p.desc}
                </p>
              </div>

              {/* Status indicator */}
              <div className="pt-4 border-t border-white/5 mt-4 text-[9px] font-mono text-brand-cyan flex items-center space-x-1 uppercase">
                <CheckCircle2 className="w-3 h-3 text-brand-cyan" />
                <span>Standardized</span>
              </div>
            </div>
          ))}
        </div>

        {/* SPECIAL EFFECT: INTERACTIVE POWER QUERY AUTOMATION SIMULATOR */}
        <div className={`rounded-2xl border p-6 sm:p-8 text-left relative overflow-hidden ${
          isDark 
            ? "bg-slate-900/30 border-white/5" 
            : "bg-slate-100/60 border-black/5 shadow-inner"
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left box: Narrative explaining step 3 (data cleaning) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 text-xs font-mono uppercase">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Power Query Automation Simulator</span>
              </div>

              <h3 className={`text-2xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                Watch Step 3 in Action
              </h3>

              <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
                Messy source databases corrupt calculations. In my pipeline, raw tables are scrubbed, normalized, and duplicates removed automatically. Try the simulator on the right: press **Execute Cleaning** to run a mock DAX/M-query routine to resolve null cells and format date strings!
              </p>

              <div className="flex space-x-2 pt-2">
                <button
                  onClick={triggerDataCleanRoutine}
                  disabled={cleaningExecuted}
                  className="px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-brand-cyan to-brand-blue shadow transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer flex items-center space-x-1.5"
                >
                  <FileCode className="w-4 h-4" />
                  <span>Execute Cleaning</span>
                </button>

                <button
                  onClick={resetDataCleanRoutine}
                  className={`px-4.5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    isDark
                      ? "border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
                      : "border-black/10 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Right box: Real-time table cleaning mockup */}
            <div className="lg:col-span-7 w-full">
              <div className={`rounded-xl border p-4 font-mono text-[10px] text-left relative overflow-hidden ${
                isDark ? "bg-black/40 border-white/5 text-gray-400" : "bg-white border-black/5 text-slate-700 shadow-sm"
              }`}>
                {/* Header bar */}
                <div className="flex justify-between items-center pb-2.5 border-b border-white/10 mb-4 text-[9px] text-gray-500">
                  <span className="flex items-center space-x-1.5">
                    <Trash2 className="w-3.5 h-3.5 text-red-400" />
                    <span>RAW_DATA_MASHUP_STREAM</span>
                  </span>
                  <span>REF: PQ_TRANSFORM_2026</span>
                </div>

                {/* Table structure */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className={`border-b ${isDark ? "border-white/5" : "border-black/5"} text-[9px] text-gray-500`}>
                        <th className="pb-2">ID</th>
                        <th className="pb-2">STAKEHOLDER</th>
                        <th className="pb-2">EMAIL_ADDR</th>
                        <th className="pb-2 text-right">GROSS_SALES</th>
                        <th className="pb-2">TRANSACT_DATE</th>
                        <th className="pb-2 text-right">QUALITY</th>
                      </tr>
                    </thead>
                    <tbody>
                      {messyData.map((row: any) => {
                        const isMessy = row.hasNull || row.isDuplicate || row.name === "NULL_ENTRY" || row.sales === "ERROR_VAL";
                        return (
                          <tr
                            key={row.id}
                            className={`border-b ${isDark ? "border-white/5" : "border-black/5"} transition-colors duration-500 ${
                              isMessy && !cleaningExecuted
                                ? "bg-red-500/5 text-red-400/90"
                                : cleaningExecuted
                                ? "bg-brand-emerald/5 text-brand-emerald"
                                : ""
                            }`}
                          >
                            <td className="py-2.5">{row.id}</td>
                            <td className="py-2.5 font-bold">
                              {row.name}
                            </td>
                            <td className="py-2.5">{row.email}</td>
                            <td className="py-2.5 text-right">{row.sales}</td>
                            <td className="py-2.5">{row.date}</td>
                            <td className="py-2.5 text-right font-bold uppercase">
                              {cleaningExecuted ? (
                                <span className="text-brand-emerald">Pass</span>
                              ) : isMessy ? (
                                <span className="text-red-500">Fail</span>
                              ) : (
                                <span className="text-brand-blue">Pending</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Action status prompt inside container */}
                <div className="pt-3.5 mt-3 border-t border-white/5 flex justify-between items-center text-[9px] text-gray-500">
                  <span>Power Query Model Code: M-Syntax</span>
                  <span className="flex items-center space-x-1 font-bold">
                    <span className={`w-2 h-2 rounded-full block ${cleaningExecuted ? "bg-brand-emerald animate-pulse" : "bg-red-400 animate-pulse"}`} />
                    <span>{cleaningExecuted ? "ETL TRANSFORMATION SECURED" : "UNCLEANED NODES DETECTED"}</span>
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
