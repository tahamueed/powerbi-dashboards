import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { STATS, TIMELINE } from "../data";
import { Award, Briefcase, Calendar, CheckCircle2, Clock, Globe, ShieldCheck } from "lucide-react";
import tahaAvatar from "../assets/images/taha_mueed_1783053624516.jpg";

interface AboutProps {
  theme: "dark" | "light";
}

export default function About({ theme }: AboutProps) {
  const isDark = theme === "dark";

  // Simulate counter-up animations
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));

  useEffect(() => {
    const duration = 2000; // ms
    const frames = 60;
    const intervalTime = duration / frames;

    let frame = 0;
    const timers = STATS.map((stat, index) => {
      const increment = stat.value / frames;
      return setInterval(() => {
        setCounts((prev) => {
          const next = [...prev];
          if (frame < frames) {
            next[index] = Math.min(stat.value, Math.round(increment * (frame + 1)));
          } else {
            next[index] = stat.value;
          }
          return next;
        });
      }, intervalTime);
    });

    const checker = setInterval(() => {
      frame++;
      if (frame >= frames) {
        clearInterval(checker);
        timers.forEach((t) => clearInterval(t));
      }
    }, intervalTime);

    return () => {
      clearInterval(checker);
      timers.forEach((t) => clearInterval(t));
    };
  }, []);

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-purple/20 bg-brand-purple/5 text-brand-purple text-xs font-mono uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>EXPERT BI PROFESSIONAL</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            About The Developer
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
            Bypassing manual weekly spreadsheets to build fully optimized, lightning-fast automated business intelligence systems.
          </p>
        </div>

        {/* Profile Card and Text Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Column: Floating Profile Card */}
          <div className="lg:col-span-4 flex justify-center">
            <div className={`w-full max-w-sm rounded-2xl border p-6 text-center relative overflow-hidden transition-all duration-300 ${
              isDark 
                ? "bg-slate-900/50 border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.3)] text-white" 
                : "bg-white border-black/10 shadow-[0_15px_35px_rgba(0,0,0,0.05)] text-slate-800"
            }`}>
              {/* Highlight gradient bar */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple" />

              {/* Developer Avatar */}
              <div className="relative w-28 h-28 mx-auto mb-4 rounded-2xl overflow-hidden bg-slate-800 flex items-center justify-center border border-white/10">
                <img
                  src={tahaAvatar}
                  alt="Taha Mueed"
                  className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent pointer-events-none" />
              </div>

              {/* Profile Details */}
              <h3 className="text-xl font-bold tracking-tight">Taha Mueed</h3>
              <p className="text-xs font-mono text-brand-cyan uppercase tracking-wider mb-4">Enterprise BI Architect</p>

              {/* Status indicators */}
              <div className="space-y-2 text-left mb-6">
                <div className={`p-2.5 rounded-lg text-xs flex items-center justify-between border ${
                  isDark ? "bg-black/20 border-white/5" : "bg-slate-100 border-black/5"
                }`}>
                  <span className="text-gray-500 font-mono">AVAILABILITY:</span>
                  <span className="font-bold text-brand-emerald flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
                    <span>10 hrs / week</span>
                  </span>
                </div>
                <div className={`p-2.5 rounded-lg text-xs flex items-center justify-between border ${
                  isDark ? "bg-black/20 border-white/5" : "bg-slate-100 border-black/5"
                }`}>
                  <span className="text-gray-500 font-mono">LOCATION:</span>
                  <span className="font-bold flex items-center space-x-1">
                    <Globe className="w-3.5 h-3.5 text-brand-blue" />
                    <span>Remote / Global</span>
                  </span>
                </div>
                <div className={`p-2.5 rounded-lg text-xs flex items-center justify-between border ${
                  isDark ? "bg-black/20 border-white/5" : "bg-slate-100 border-black/5"
                }`}>
                  <span className="text-gray-500 font-mono">SPECIALTY:</span>
                  <span className="font-bold text-brand-purple">DAX & Star Schema</span>
                </div>
              </div>

              {/* Certifications Row */}
              <div className="space-y-2 text-left">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block mb-1">Microsoft Certified</span>
                <div className="flex items-center space-x-2 text-xs">
                  <ShieldCheck className="w-4.5 h-4.5 text-brand-cyan shrink-0" />
                  <span>PL-300: Power BI Data Analyst Associate</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <ShieldCheck className="w-4.5 h-4.5 text-brand-purple shrink-0" />
                  <span>DP-500: Azure Enterprise BI Specialist</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative */}
          <div className="lg:col-span-8 space-y-6 text-left">
            <h3 className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              Bridging the gap between raw database clusters and strategic executive alignment.
            </h3>
            <p className={`leading-relaxed ${isDark ? "text-gray-300" : "text-slate-700"}`}>
              For the past 8 years, I have worked at the intersection of data engineering, dashboard visual architecture, and business operations. My mission is simple: to make data clean, fast, and understandable. 
            </p>
            <p className={`leading-relaxed ${isDark ? "text-gray-300" : "text-slate-700"}`}>
              Too many organizations build slow, over-engineered dashboards that staff ignore because they are confusing and take minutes to render. I enforce rigorous star-schema data modeling (Fact and Dimension structures) coupled with clean aesthetic grids. This ensures your dashboard feels like a high-end application and loads in milliseconds.
            </p>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start space-x-2">
                <CheckCircle2 className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                <div>
                  <span className={`block font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>Performance Driven</span>
                  <span className="text-xs text-gray-500">I re-engineer legacy DAX formulas and SQL queries to reduce load times by up to 90%.</span>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <span className={`block font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>User-centric UI/UX</span>
                  <span className="text-xs text-gray-500">Dashboards follow professional UI guidelines: customized grids, visual hierarchy, and cohesive palettes.</span>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle2 className="w-5 h-5 text-brand-purple shrink-0 mt-0.5" />
                <div>
                  <span className={`block font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>Full Stack ETL Pipelines</span>
                  <span className="text-xs text-gray-500">Comfortable setting up SQL databases, Alteryx pipelines, or Python cron jobs to ingest raw data smoothly.</span>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                <div>
                  <span className={`block font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>Enterprise Alignment</span>
                  <span className="text-xs text-gray-500">Reports align perfectly with crucial C-suite targets: EBITDA, ARR, Churn, and gross operational profit.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Counter Up Statistics Bento Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-20">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`p-6 rounded-2xl border text-left transition-colors duration-300 ${
                isDark 
                  ? "bg-slate-900/40 border-white/5 hover:border-brand-cyan/20" 
                  : "bg-white border-black/5 hover:border-brand-blue/20 shadow-sm"
              }`}
            >
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight block text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-blue mb-1">
                {counts[i]}
                {stat.suffix}
              </span>
              <span className={`block font-bold text-sm mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>{stat.label}</span>
              <span className="text-xs text-gray-500 block leading-normal">{stat.description}</span>
            </div>
          ))}
        </div>

        {/* Professional Career History Timeline */}
        <div className="space-y-8 text-left max-w-4xl mx-auto">
          <div className="flex items-center space-x-2.5 pb-2 border-b border-white/10 mb-8">
            <Clock className="w-5 h-5 text-brand-cyan" />
            <h3 className={`text-xl font-bold uppercase tracking-wider ${isDark ? "text-white" : "text-slate-900"}`}>
              Professional Timeline & Experience
            </h3>
          </div>

          <div className="relative border-l-2 border-slate-800 ml-3 space-y-10 pl-6 sm:pl-8">
            {TIMELINE.map((time, idx) => (
              <div key={idx} className="relative group">
                {/* Bullet point node */}
                <div className="absolute left-[-31px] sm:left-[-33px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-brand-cyan group-hover:bg-brand-cyan transition-colors duration-300" />

                <div className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs font-mono">
                    <span className="text-brand-cyan font-bold uppercase tracking-wider flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{time.year}</span>
                    </span>
                    <span className="text-gray-500 font-semibold">{time.company}</span>
                  </div>

                  <h4 className={`text-lg font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                    {time.role}
                  </h4>

                  <p className={`text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
                    {time.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
