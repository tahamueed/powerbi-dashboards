import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp,
  Sliders,
  Filter,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  Database,
  Layers,
  Sparkles,
  BarChart3,
  Calendar,
  Grid,
  Users,
  Compass,
  DollarSign,
  Briefcase
} from "lucide-react";

interface InteractiveDashboardGalleryProps {
  theme: "dark" | "light";
}

export default function InteractiveDashboardGallery({ theme }: InteractiveDashboardGalleryProps) {
  const isDarkOuter = theme === "dark";

  // Gallery view controls
  const [activeDashboard, setActiveDashboard] = useState<"sales" | "hr" | "healthcare" | "inventory">("sales");
  const [innerTheme, setInnerTheme] = useState<"dark" | "light">("dark");
  const [rotationAngle, setRotationAngle] = useState<number>(0); // 3D Perspective angle (0, -5, 5, etc.)
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Dynamic filter state
  const [selectedRegion, setSelectedRegion] = useState<"All" | "US" | "EU" | "APAC">("All");
  const [selectedSegment, setSelectedSegment] = useState<"All" | "Direct" | "Partner">("All");
  const [kpiMultiplier, setKpiMultiplier] = useState<number>(1);

  // Recalculate numbers upon filter adjustments
  useEffect(() => {
    let factor = 1.0;
    if (selectedRegion === "US") factor *= 1.25;
    if (selectedRegion === "EU") factor *= 0.85;
    if (selectedRegion === "APAC") factor *= 0.70;
    if (selectedSegment === "Direct") factor *= 0.90;
    if (selectedSegment === "Partner") factor *= 0.65;
    setKpiMultiplier(factor);
  }, [selectedRegion, selectedSegment]);

  // Dashboard Specific Datasets
  const getDashboardKPIs = () => {
    switch (activeDashboard) {
      case "sales":
        return [
          { label: "Net Revenue", value: `$${Math.round(4125000 * kpiMultiplier).toLocaleString()}`, trend: "+14.2%", color: "cyan" },
          { label: "Gross Margin", value: `${(64.2 * (kpiMultiplier > 1 ? 1.02 : 0.98)).toFixed(1)}%`, trend: "+1.8%", color: "blue" },
          { label: "CAC Expense", value: `$${Math.round(180 * (kpiMultiplier > 1 ? 0.92 : 1.05))}`, trend: "-12.5%", color: "purple" }
        ];
      case "hr":
        return [
          { label: "Active Headcount", value: Math.round(1450 * kpiMultiplier).toLocaleString(), trend: "+4.5%", color: "purple" },
          { label: "Annual Attrition", value: `${(8.4 * (kpiMultiplier > 1 ? 0.85 : 1.12)).toFixed(1)}%`, trend: "-2.1%", color: "emerald" },
          { label: "Satisfaction Score", value: `${(4.3 * (kpiMultiplier > 1 ? 1.05 : 0.95)).toFixed(1)}/5`, trend: "+6.0%", color: "cyan" }
        ];
      case "healthcare":
        return [
          { label: "Triage Capacity", value: Math.round(380 * kpiMultiplier).toLocaleString(), trend: "+8.9%", color: "emerald" },
          { label: "Bed Allocation %", value: `${(84.2 * (kpiMultiplier > 1 ? 1.05 : 0.93)).toFixed(1)}%`, trend: "-4.2%", color: "cyan" },
          { label: "Avg Consultation", value: `${Math.round(24 * (kpiMultiplier > 1 ? 0.90 : 1.10))}m`, trend: "-10.8%", color: "blue" }
        ];
      default: // inventory
        return [
          { label: "SKU Valuation", value: `$${Math.round(2840000 * kpiMultiplier).toLocaleString()}`, trend: "+2.4%", color: "blue" },
          { label: "Turnover Ratios", value: `${(4.8 * kpiMultiplier).toFixed(2)}x`, trend: "+15.2%", color: "purple" },
          { label: "Fill Rates", value: `${(98.4 * (kpiMultiplier > 1 ? 1.01 : 0.98)).toFixed(1)}%`, trend: "+0.5%", color: "emerald" }
        ];
    }
  };

  // Generate responsive SVG paths dynamically based on active filters & type
  const getDynamicPath = () => {
    const basePaths = {
      sales: [80, 140, 110, 190, 130, 240, 170],
      hr: [210, 190, 180, 150, 130, 110, 95],
      healthcare: [95, 120, 180, 150, 220, 130, 160],
      inventory: [150, 170, 160, 190, 210, 180, 240]
    };

    const points = basePaths[activeDashboard].map((val, idx) => {
      const x = 40 + idx * 75;
      const y = 280 - val * kpiMultiplier * 0.8;
      return { x, y };
    });

    return points;
  };

  const chartPoints = getDynamicPath();
  const isDarkInner = innerTheme === "dark";

  return (
    <section id="gallery" className="py-24 relative z-10 bg-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xs font-mono uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>INTERACTIVE PLAYGROUND</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDarkOuter ? "text-white" : "text-slate-900"}`}>
            Interactive Dashboard Gallery
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDarkOuter ? "text-gray-400" : "text-slate-600"}`}>
            Interact with mock custom business dashboards directly. Change filters, toggle views, and watch dynamic recalculations in real-time.
          </p>
        </div>

        {/* Outer Grid: Controls and Embedded Sandbox Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Playground Controller Station */}
          <div className="lg:col-span-4 space-y-5">
            
            {/* Dashboard Selector glass card */}
            <div className={`p-5 rounded-2xl border text-left space-y-4 ${
              isDarkOuter ? "bg-slate-900/50 border-white/10" : "bg-white border-black/10 shadow-sm"
            }`}>
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">1. Select Target Dashboard</span>
              
              <div className="space-y-2">
                {[
                  { id: "sales", label: "Revenue Operations Hub", icon: DollarSign, color: "text-brand-cyan bg-brand-cyan/10" },
                  { id: "hr", label: "HR Team Attrition Tracker", icon: Users, color: "text-brand-purple bg-brand-purple/10" },
                  { id: "healthcare", label: "Healthcare Facility Patient Flow", icon: BarChart3, color: "text-brand-blue bg-brand-blue/10" },
                  { id: "inventory", label: "Inventory SKU Turnover Matrix", icon: Grid, color: "text-brand-emerald bg-brand-emerald/10" }
                ].map((db) => (
                  <button
                    key={db.id}
                    onClick={() => {
                      setActiveDashboard(db.id as any);
                    }}
                    className={`w-full p-3.5 rounded-xl border flex items-center space-x-3 text-left transition-all duration-200 cursor-pointer ${
                      activeDashboard === db.id
                        ? "border-brand-cyan bg-gradient-to-r from-brand-cyan/15 to-transparent font-bold scale-[1.01]"
                        : isDarkOuter
                        ? "border-white/5 bg-slate-950/40 text-gray-400 hover:text-white hover:border-white/10"
                        : "border-black/5 bg-slate-50 text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${db.color}`}>
                      <db.icon className="w-4.5 h-4.5" />
                    </div>
                    <span className="text-xs uppercase tracking-wider">{db.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated 3D Angle Perspective slider card */}
            <div className={`p-5 rounded-2xl border text-left space-y-3.5 ${
              isDarkOuter ? "bg-slate-900/50 border-white/10" : "bg-white border-black/10 shadow-sm"
            }`}>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">2. Interactive 3D Rotation</span>
                <span className="text-xs font-mono font-bold text-brand-purple">{rotationAngle}° Y-Axis</span>
              </div>
              <input
                type="range"
                min="-15"
                max="15"
                step="5"
                value={rotationAngle}
                onChange={(e) => setRotationAngle(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-purple"
              />
              <p className="text-[10px] text-gray-500 leading-normal">
                Simulate a modern 3D floating viewport perspective. Use the slider above to rotate the mock canvas along the Y-axis.
              </p>
            </div>

            {/* Sandbox details */}
            <div className={`p-5 rounded-2xl border text-left space-y-2.5 ${
              isDarkOuter ? "bg-slate-900/50 border-white/10" : "bg-white border-black/10 shadow-sm"
            }`}>
              <div className="flex items-center space-x-2 text-brand-cyan">
                <Sparkles className="w-4 h-4" />
                <h4 className="text-xs font-bold uppercase tracking-wider">Playground Statistics</h4>
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                <div className={`p-2 rounded-lg ${isDarkOuter ? "bg-black/30" : "bg-slate-100"}`}>
                  <span className="text-gray-500 block text-[9px] uppercase">Active Filters</span>
                  <span className={`font-bold ${isDarkOuter ? "text-white" : "text-slate-800"}`}>
                    Region: {selectedRegion}
                  </span>
                </div>
                <div className={`p-2 rounded-lg ${isDarkOuter ? "bg-black/30" : "bg-slate-100"}`}>
                  <span className="text-gray-500 block text-[9px] uppercase">Data Refreshes</span>
                  <span className="text-brand-emerald font-bold">100% Real-time</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Embedded Dashboard Mockup Block */}
          <div
            className={`lg:col-span-8 w-full transition-all duration-500 ${
              isFullscreen ? "fixed inset-0 z-50 p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto flex items-center justify-center" : "relative"
            }`}
          >
            {/* 3D Transform wrapper container */}
            <div
              style={{
                transform: isFullscreen ? "none" : `perspective(1000px) rotateY(${rotationAngle}deg)`,
                transition: "transform 0.4s ease-out"
              }}
              className={`w-full rounded-2xl border p-4 sm:p-5 transition-all duration-300 shadow-2xl ${
                isFullscreen ? "max-w-4xl" : ""
              } ${
                isDarkInner
                  ? "bg-slate-950 border-white/10 text-white"
                  : "bg-white border-black/10 text-slate-900"
              }`}
            >
              
              {/* Internal Dashboard Top control bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10 mb-4 text-xs font-mono">
                <div className="flex items-center space-x-2">
                  <Database className="w-4.5 h-4.5 text-brand-cyan" />
                  <span className="font-bold uppercase tracking-wider">
                    {activeDashboard === "sales" && "Revenue Operations Hub"}
                    {activeDashboard === "hr" && "Attrition Predictive Suite"}
                    {activeDashboard === "healthcare" && "Patient Flow Ledger"}
                    {activeDashboard === "inventory" && "SKU Valuation Ledger"}
                  </span>
                </div>

                {/* Toolbar buttons */}
                <div className="flex items-center space-x-2.5">
                  {/* Theme toggler inside dashboard */}
                  <button
                    onClick={() => setInnerTheme(innerTheme === "dark" ? "light" : "dark")}
                    className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                      isDarkInner
                        ? "bg-slate-900/60 border-white/15 text-yellow-400 hover:text-white"
                        : "bg-slate-100 border-black/10 text-brand-purple hover:text-slate-900"
                    }`}
                    title="Toggle Dashboard Inner Theme"
                  >
                    {isDarkInner ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  </button>

                  {/* Maximize toggle */}
                  <button
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                      isDarkInner
                        ? "bg-slate-900/60 border-white/15 text-gray-400 hover:text-white"
                        : "bg-slate-100 border-black/10 text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Dynamic Filter Controls Bar inside Dashboard */}
              <div className={`p-3 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 mb-4 ${
                isDarkInner ? "bg-slate-900/45 border-white/5" : "bg-slate-50 border-black/5"
              }`}>
                {/* Region Selector */}
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono text-gray-500 uppercase">Region:</span>
                  <div className="flex space-x-1">
                    {(["All", "US", "EU", "APAC"] as const).map((reg) => (
                      <button
                        key={reg}
                        onClick={() => setSelectedRegion(reg)}
                        className={`px-2.5 py-1 rounded text-[10px] font-mono border transition-all cursor-pointer ${
                          selectedRegion === reg
                            ? "bg-brand-cyan border-brand-cyan text-slate-950 font-bold"
                            : isDarkInner
                            ? "bg-slate-950/60 border-white/5 text-gray-400 hover:text-white"
                            : "bg-white border-black/10 text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {reg}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Segment Selector */}
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono text-gray-500 uppercase">Channel:</span>
                  <div className="flex space-x-1">
                    {(["All", "Direct", "Partner"] as const).map((seg) => (
                      <button
                        key={seg}
                        onClick={() => setSelectedSegment(seg)}
                        className={`px-2.5 py-1 rounded text-[10px] font-mono border transition-all cursor-pointer ${
                          selectedSegment === seg
                            ? "bg-brand-blue border-brand-blue text-white font-bold"
                            : isDarkInner
                            ? "bg-slate-950/60 border-white/5 text-gray-400 hover:text-white"
                            : "bg-white border-black/10 text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {seg}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dynamic Recalculated KPI Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                {getDashboardKPIs().map((k) => (
                  <div
                    key={k.label}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isDarkInner
                        ? "bg-slate-900/30 border-white/5 hover:border-white/10"
                        : "bg-slate-50 border-black/5 hover:border-black/10 shadow-sm"
                    }`}
                  >
                    <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest block mb-1">
                      {k.label}
                    </span>
                    <span className="text-base font-extrabold block tracking-tight">
                      {k.value}
                    </span>
                    <span className="text-[9px] font-mono block text-brand-emerald">
                      {k.trend} <span className="text-gray-500 font-normal">vs last period</span>
                    </span>
                  </div>
                ))}
              </div>

              {/* Dynamically Redrawn SVG Chart Visual representation */}
              <div className={`p-4 rounded-xl border text-left ${
                isDarkInner ? "bg-slate-900/20 border-white/5" : "bg-slate-50 border-black/5"
              }`}>
                <div className="flex justify-between items-center pb-2 border-b border-white/5 mb-3 text-xs">
                  <span className="font-bold text-brand-cyan">DYNAMIC HISTORIC TIMELINE</span>
                  <span className="text-[9px] font-mono text-gray-500">AUDITED BY DRILL-DOWN</span>
                </div>

                <div className="h-44 flex items-end justify-center">
                  <svg viewBox="0 0 540 300" className="w-full h-40">
                    <defs>
                      <linearGradient id="innerChartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    
                    {/* Gridlines */}
                    <line x1="0" y1="75" x2="540" y2="75" stroke={isDarkInner ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"} strokeDasharray="3" />
                    <line x1="0" y1="150" x2="540" y2="150" stroke={isDarkInner ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"} strokeDasharray="3" />
                    <line x1="0" y1="225" x2="540" y2="225" stroke={isDarkInner ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"} strokeDasharray="3" />

                    {/* Filled Area */}
                    <path
                      d={`M ${chartPoints[0].x} 300 
                          ${chartPoints.map(p => `L ${p.x} ${p.y}`).join(" ")} 
                          L ${chartPoints[chartPoints.length - 1].x} 300 Z`}
                      fill="url(#innerChartGrad)"
                      className="transition-all duration-500"
                    />

                    {/* Glowing Stroke line */}
                    <path
                      d={chartPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")}
                      fill="none"
                      stroke="#06B6D4"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      className="transition-all duration-500"
                    />

                    {/* Nodes */}
                    {chartPoints.map((p, i) => (
                      <circle
                        key={i}
                        cx={p.x}
                        cy={p.y}
                        r="4.5"
                        fill="#06B6D4"
                        stroke={isDarkInner ? "#09090b" : "#ffffff"}
                        strokeWidth="2"
                        className="transition-all duration-500"
                      />
                    ))}
                  </svg>
                </div>

                {/* Chart labels row */}
                <div className="flex justify-between text-[8px] font-mono text-gray-500 px-3.5 mt-2 uppercase">
                  <span>Week 01</span>
                  <span>Week 02</span>
                  <span>Week 03</span>
                  <span>Week 04</span>
                  <span>Week 05</span>
                  <span>Week 06</span>
                  <span>Week 07</span>
                </div>
              </div>

              {/* In-dashboard bottom informational stats line */}
              <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 mt-4 pt-3.5 border-t border-white/5">
                <span>Refreshed automatically every 3 mins</span>
                <span className="text-brand-cyan">MetricForge Embedded Portal v4.1</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
