import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp,
  BarChart3,
  Download,
  Briefcase,
  Play,
  Layers,
  MapPin,
  RefreshCw,
  Sliders,
  DollarSign,
  ShoppingCart,
  Users,
  Target
} from "lucide-react";

interface HeroProps {
  theme: "dark" | "light";
}

export default function Hero({ theme }: HeroProps) {
  const isDark = theme === "dark";

  // Dashboard state
  const [activeTab, setActiveTab] = useState<"line" | "bar" | "pie" | "map">("line");
  const [multiplier, setMultiplier] = useState(1);
  const [forecastYear, setForecastYear] = useState(2027);
  const [pulseCount, setPulseCount] = useState(0);

  // Auto-pulse numbers
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseCount((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const kpis = [
    {
      label: "Revenue",
      value: `$${(1245800 * multiplier).toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
      change: "+14.2%",
      color: "cyan",
      icon: DollarSign,
      desc: "Gross intake YTD"
    },
    {
      label: "Sales",
      value: (18420 * multiplier).toLocaleString(undefined, { maximumFractionDigits: 0 }),
      change: "+22.5%",
      color: "blue",
      icon: ShoppingCart,
      desc: "Units converted"
    },
    {
      label: "Profit",
      value: `$${(498300 * multiplier).toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
      change: "+8.9%",
      color: "purple",
      icon: TrendingUp,
      desc: "Net operating income"
    },
    {
      label: "Growth",
      value: `${(24.8 * multiplier).toFixed(1)}%`,
      change: "+4.1%",
      color: "emerald",
      icon: Target,
      desc: "YoY growth speed"
    },
    {
      label: "Conversion",
      value: `${(3.4 * (multiplier > 1 ? 1.15 : 1)).toFixed(2)}%`,
      change: "+0.8%",
      color: "blue",
      icon: Users,
      desc: "Leads to sales ratios"
    },
    {
      label: "Forecast",
      value: `$${(1650000 * multiplier * (forecastYear === 2028 ? 1.25 : 1)).toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
      change: `Est ${forecastYear}`,
      color: "purple",
      icon: Layers,
      desc: "Projected annual EBIT"
    }
  ];

  // Helper function to smooth scroll
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  // SVG Chart Data Definitions
  const lineChartData = [
    { x: 30, y: 150 },
    { x: 90, y: 120 },
    { x: 150, y: 190 },
    { x: 210, y: 80 },
    { x: 270, y: 220 },
    { x: 330, y: 130 },
    { x: 390, y: 240 },
    { x: 450, y: 160 },
    { x: 510, y: 280 }
  ];

  const barChartData = [
    { label: "Jan", val: 120 },
    { label: "Feb", val: 180 },
    { label: "Mar", val: 150 },
    { label: "Apr", val: 260 },
    { label: "May", val: 210 },
    { label: "Jun", val: 290 },
    { label: "Jul", val: 320 }
  ];

  const pieChartData = [
    { label: "Direct", pct: 40, color: "#3B82F6", offset: 0 },
    { label: "Organic", pct: 30, color: "#06B6D4", offset: 40 },
    { label: "Referral", pct: 20, color: "#8B5CF6", offset: 70 },
    { label: "Social", pct: 10, color: "#10B981", offset: 90 }
  ];

  const mapPins = [
    { x: 120, y: 80, name: "North America", value: "$450k" },
    { x: 280, y: 120, name: "Europe Operations", value: "$380k" },
    { x: 380, y: 190, name: "APAC Regional", value: "$310k" },
    { x: 160, y: 220, name: "LATAM Enterprise", value: "$105k" }
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Call to Action Details */}
        <div className="lg:col-span-5 space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xs font-mono tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cyan"></span>
            </span>
            <span>AVAILABLE FOR ENTERPRISE RETAINERS</span>
          </div>

          <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Transforming Raw Data Into{" "}
            <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple text-transparent bg-clip-text">
              Powerful Business Insights
            </span>
          </h1>

          <p className={`text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed ${
            isDark ? "text-gray-400" : "text-slate-600"
          }`}>
            I design interactive Power BI, Excel, and Tableau dashboards that help modern businesses bypass messy spreadsheets and make smarter, metrics-driven decisions.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            {/* View Portfolio Button */}
            <button
              onClick={() => scrollToId("portfolio")}
              className="w-full sm:w-auto px-7 py-4 rounded-xl text-xs font-bold uppercase tracking-widest text-white bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple shadow-lg shadow-brand-blue/25 hover:shadow-brand-blue/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
            >
              <BarChart3 className="w-4 h-4" />
              <span>View Portfolio</span>
            </button>

            {/* Hire Me Button */}
            <button
              onClick={() => scrollToId("contact")}
              className={`w-full sm:w-auto px-7 py-4 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center space-x-2 ${
                isDark
                  ? "border-white/10 text-white bg-white/5 hover:bg-white/10 hover:border-brand-purple/50"
                  : "border-black/10 text-slate-900 bg-black/5 hover:bg-black/10 hover:border-brand-blue/50"
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Hire Developer</span>
            </button>

            {/* Resume Button */}
            <button
              onClick={() => {
                alert("✨ CV Download triggered! This simulated resume compiles top BI experience, automated pipelines, and cloud database optimizations.");
              }}
              className={`w-full sm:w-auto px-5 py-4 rounded-xl text-xs font-bold uppercase tracking-widest border border-dashed transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center space-x-1.5 ${
                isDark
                  ? "border-brand-cyan/30 text-brand-cyan hover:bg-brand-cyan/10"
                  : "border-brand-blue/30 text-brand-blue hover:bg-brand-blue/10"
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </div>

          {/* Quick trust metrics */}
          <div className="pt-6 border-t border-white/5 grid grid-cols-3 gap-4 text-center lg:text-left">
            <div>
              <span className={`block text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>140+</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Dashboards</span>
            </div>
            <div>
              <span className={`block text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>8+ Yrs</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Experience</span>
            </div>
            <div>
              <span className={`block text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>$1.2M+</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Value Generated</span>
            </div>
          </div>
        </div>

        {/* Right Side: Immersive Simulated 3D Dashboard representation */}
        <div className="lg:col-span-7 flex justify-center relative w-full">
          
          {/* Subtle surrounding neon glow meshes */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-brand-cyan/10 to-brand-purple/10 blur-3xl rounded-3xl opacity-60 pointer-events-none" />

          {/* Frame representing a floating Glassmorphic dashboard browser mockup */}
          <div
            className={`w-full max-w-2xl rounded-2xl border p-4.5 sm:p-6 transition-all duration-500 hover:shadow-2xl hover:translate-y-[-4px] relative z-10 cursor-default ${
              isDark
                ? "bg-slate-900/75 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-white"
                : "bg-white/80 border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] text-slate-800"
            }`}
          >
            {/* Dashboard Mockup Top bar controls */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-500 block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500 block" />
                <span className="w-3 h-3 rounded-full bg-green-500 block" />
                <span className={`text-xs font-mono pl-2 tracking-widest uppercase ${isDark ? "text-gray-400" : "text-slate-500"}`}>
                  LIVE_ANALYTICS_SANDBOX
                </span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                <span className="text-[10px] font-mono text-gray-400">DATA LOADED SECURELY</span>
              </div>
            </div>

            {/* Simulated Live Tuning Sliders */}
            <div className={`p-3 rounded-xl border mb-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center ${
              isDark ? "bg-black/40 border-white/5" : "bg-slate-100/60 border-black/5"
            }`}>
              {/* Scale simulation multiplier */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono text-gray-400 flex items-center space-x-1 uppercase">
                    <Sliders className="w-3 h-3 text-brand-cyan" />
                    <span>Scale Simulation</span>
                  </label>
                  <span className="text-xs font-mono font-bold text-brand-cyan">{multiplier}x Scale</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.25"
                  value={multiplier}
                  onChange={(e) => setMultiplier(parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-cyan"
                />
              </div>

              {/* Target Forecast Year */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono text-gray-400 flex items-center space-x-1 uppercase">
                    <RefreshCw className="w-3 h-3 text-brand-purple" />
                    <span>Forecast Window</span>
                  </label>
                  <span className="text-xs font-mono font-bold text-brand-purple">{forecastYear} Fiscal</span>
                </div>
                <div className="flex space-x-1">
                  {[2027, 2028, 2029].map((yr) => (
                    <button
                      key={yr}
                      onClick={() => setForecastYear(yr)}
                      className={`flex-1 py-1 rounded text-[10px] font-mono border transition-all duration-200 cursor-pointer ${
                        forecastYear === yr
                          ? "bg-brand-purple border-brand-purple text-white shadow-sm"
                          : isDark
                          ? "bg-slate-800/50 border-white/5 text-gray-400 hover:text-white"
                          : "bg-white border-black/10 text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Continuous looping KPI Cards grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
              {kpis.map((k, index) => {
                const IconComp = k.icon;
                // Periodic animated pop/pulse based on indices
                const shouldPulse = (pulseCount + index) % 6 === 0;

                return (
                  <motion.div
                    key={k.label}
                    animate={shouldPulse ? { scale: [1, 1.03, 1] } : {}}
                    transition={{ duration: 0.6 }}
                    className={`p-3 rounded-xl border text-left transition-all duration-300 relative overflow-hidden ${
                      shouldPulse
                        ? k.color === "cyan"
                          ? "border-brand-cyan/60 bg-brand-cyan/5 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                          : k.color === "purple"
                          ? "border-brand-purple/60 bg-brand-purple/5 shadow-[0_0_15px_rgba(139,92,246,0.15)]"
                          : k.color === "emerald"
                          ? "border-brand-emerald/60 bg-brand-emerald/5 shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                          : "border-brand-blue/60 bg-brand-blue/5 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                        : isDark
                        ? "bg-slate-800/40 border-white/5 hover:border-white/10"
                        : "bg-white border-black/5 hover:border-black/10 shadow-sm"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1.5">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">
                        {k.label}
                      </span>
                      <IconComp className={`w-3.5 h-3.5 ${
                        k.color === "cyan"
                          ? "text-brand-cyan"
                          : k.color === "purple"
                          ? "text-brand-purple"
                          : k.color === "emerald"
                          ? "text-brand-emerald"
                          : "text-brand-blue"
                      }`} />
                    </div>
                    <span className="text-sm font-extrabold block tracking-tight">
                      {k.value}
                    </span>
                    <span className={`text-[9px] font-mono block ${
                      k.change.startsWith("-") ? "text-red-500" : "text-brand-emerald"
                    }`}>
                      {k.change} <span className="text-gray-500 font-normal">{k.desc}</span>
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Mini Dashboard Core Visualizer with Tabs */}
            <div className={`rounded-xl border p-4 text-left ${
              isDark ? "bg-slate-950/40 border-white/5" : "bg-slate-50 border-black/5"
            }`}>
              <div className="flex justify-between items-center pb-3 border-b border-white/10 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">
                  {activeTab === "line" && "Live Trend Matrix"}
                  {activeTab === "bar" && "Monthly Units Ledger"}
                  {activeTab === "pie" && "Customer Channel Share"}
                  {activeTab === "map" && "Global Distribution Map"}
                </span>

                {/* Tab switch buttons */}
                <div className="flex space-x-1 bg-slate-800/40 p-0.5 rounded-lg border border-white/5">
                  {(["line", "bar", "pie", "map"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-2 py-1 rounded text-[10px] font-mono capitalize transition-all duration-200 cursor-pointer ${
                        activeTab === tab
                          ? "bg-brand-cyan text-slate-950 font-bold"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Simulated Renderings */}
              <div className="h-44 flex items-center justify-center relative overflow-hidden">
                <AnimatePresence mode="wait">
                  
                  {/* Line Chart Render */}
                  {activeTab === "line" && (
                    <motion.div
                      key="line-chart"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full h-full flex flex-col justify-end"
                    >
                      <svg viewBox="0 0 540 300" className="w-full h-36">
                        <defs>
                          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        {/* Grid lines */}
                        <line x1="0" y1="75" x2="540" y2="75" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
                        <line x1="0" y1="150" x2="540" y2="150" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />
                        <line x1="0" y1="225" x2="540" y2="225" stroke="rgba(255,255,255,0.05)" strokeDasharray="4" />

                        {/* Shaded Area */}
                        <path
                          d={`M ${lineChartData[0].x} 300 
                              ${lineChartData.map(d => `L ${d.x} ${300 - d.y * multiplier * 0.7}`).join(" ")} 
                              L ${lineChartData[lineChartData.length - 1].x} 300 Z`}
                          fill="url(#lineGrad)"
                        />
                        {/* Line Path */}
                        <motion.path
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1 }}
                          d={lineChartData.map((d, idx) => 
                            `${idx === 0 ? "M" : "L"} ${d.x} ${300 - d.y * multiplier * 0.7}`
                          ).join(" ")}
                          fill="none"
                          stroke="#06B6D4"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                        {/* Joint nodes */}
                        {lineChartData.map((d, i) => (
                          <circle
                            key={i}
                            cx={d.x}
                            cy={300 - d.y * multiplier * 0.7}
                            r="4"
                            className="fill-brand-cyan stroke-slate-900 stroke-[2px]"
                          />
                        ))}
                      </svg>
                      <div className="flex justify-between text-[8px] font-mono text-gray-500 px-3 mt-1 uppercase">
                        <span>Q1 Retail</span>
                        <span>Q2 Growth</span>
                        <span>Q3 Pivot</span>
                        <span>Q4 Consolidation</span>
                      </div>
                    </motion.div>
                  )}

                  {/* Bar Chart Render */}
                  {activeTab === "bar" && (
                    <motion.div
                      key="bar-chart"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full h-full flex flex-col justify-end"
                    >
                      <div className="flex items-end justify-between h-36 px-4">
                        {barChartData.map((b) => {
                          const computedHeight = Math.min(100, (b.val * multiplier) / 3.5);
                          return (
                            <div key={b.label} className="flex flex-col items-center flex-1 space-y-1.5">
                              <span className="text-[8px] font-mono font-bold text-brand-blue">
                                {Math.round(b.val * multiplier)}
                              </span>
                              <div className="w-5 sm:w-7 bg-slate-800/40 rounded-t-lg h-28 flex items-end overflow-hidden relative border border-white/5">
                                <motion.div
                                  initial={{ height: 0 }}
                                  animate={{ height: `${computedHeight}%` }}
                                  transition={{ duration: 0.8 }}
                                  className="w-full bg-gradient-to-t from-brand-blue via-brand-cyan to-brand-purple rounded-t-sm"
                                />
                              </div>
                              <span className="text-[9px] font-mono text-gray-500 uppercase">{b.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {/* Pie/Donut Chart Render */}
                  {activeTab === "pie" && (
                    <motion.div
                      key="pie-chart"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full h-full flex items-center justify-around"
                    >
                      <div className="relative w-32 h-32 flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full">
                          {pieChartData.map((p, idx) => {
                            // Calculate circumference
                            const radius = 35;
                            const circum = 2 * Math.PI * radius;
                            const strokeDash = (p.pct * circum) / 100;
                            const strokeOffset = circum - strokeDash;

                            // Dynamic offset accumulation
                            let rotationOffset = 0;
                            for (let k = 0; k < idx; k++) {
                              rotationOffset += pieChartData[k].pct;
                            }
                            const rotationDegrees = (rotationOffset * 360) / 100;

                            return (
                              <circle
                                key={p.label}
                                cx="50"
                                cy="50"
                                r={radius}
                                fill="transparent"
                                stroke={p.color}
                                strokeWidth="12"
                                strokeDasharray={circum}
                                strokeDashoffset={strokeOffset}
                                transform={`rotate(${rotationDegrees} 50 50)`}
                                className="transition-all duration-500"
                              />
                            );
                          })}
                        </svg>
                        <div className="absolute text-center">
                          <span className="text-xs text-gray-500 uppercase block font-mono">Total</span>
                          <span className="text-base font-extrabold block">100%</span>
                        </div>
                      </div>
                      
                      {/* Legends */}
                      <div className="space-y-1.5 text-left">
                        {pieChartData.map((p) => (
                          <div key={p.label} className="flex items-center space-x-2 text-xs">
                            <span className="w-2.5 h-2.5 rounded-full block" style={{ backgroundColor: p.color }} />
                            <span className="font-mono text-gray-400 w-16">{p.label}</span>
                            <span className={`font-mono font-bold ${isDark ? "text-white" : "text-slate-800"}`}>
                              {Math.round(p.pct * (multiplier > 1.2 ? 1.05 : 1))}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Geographical Map Render */}
                  {activeTab === "map" && (
                    <motion.div
                      key="map-chart"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full h-full flex flex-col justify-center relative"
                    >
                      {/* Custom stylized vector grid to represent global map grids */}
                      <div className="absolute inset-4 rounded-lg bg-slate-900/30 border border-white/5 overflow-hidden flex items-center justify-center">
                        <div className="w-full h-full opacity-10 absolute bg-mesh-dark scale-150" />
                        <svg viewBox="0 0 500 250" className="w-full h-full opacity-60">
                          {/* Simulated continent shapes using smooth polygons */}
                          <path d="M 40 40 L 100 30 L 150 70 L 120 120 L 70 140 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                          <path d="M 220 50 L 320 40 L 310 110 L 250 140 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                          <path d="M 330 110 L 420 100 L 440 180 L 360 170 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                          <path d="M 110 160 L 150 180 L 140 230 L 100 210 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

                          {/* Connection paths */}
                          <path d="M 120 80 Q 200 60 280 120" fill="none" stroke="rgba(6,182,212,0.3)" strokeWidth="1.5" strokeDasharray="3" />
                          <path d="M 280 120 Q 330 150 380 190" fill="none" stroke="rgba(139,92,246,0.3)" strokeWidth="1.5" strokeDasharray="3" />
                        </svg>

                        {/* Interactive pulsating regional hot circles */}
                        {mapPins.map((p) => (
                          <div
                            key={p.name}
                            className="absolute"
                            style={{ left: `${(p.x / 500) * 100}%`, top: `${(p.y / 250) * 100}%` }}
                          >
                            <span className="relative flex h-3 w-3">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-cyan"></span>
                            </span>

                            {/* Floating text labels */}
                            <div className="absolute left-4 top-[-10px] bg-slate-950/80 border border-white/10 px-1.5 py-0.5 rounded text-[8px] font-mono text-white whitespace-nowrap">
                              {p.name}: <span className="text-brand-cyan font-bold">{p.value}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>
            
            {/* Legend indicators beneath chart */}
            <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 pt-3.5 mt-2 border-t border-white/5">
              <span>Interactive Model: Rev 3.92</span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse" />
                <span>ONLINE CONNECTION READY</span>
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
