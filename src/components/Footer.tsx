import React, { useState } from "react";
import { Mail, ArrowRight, Database, CheckCircle2 } from "lucide-react";

interface FooterProps {
  theme: "dark" | "light";
}

export default function Footer({ theme }: FooterProps) {
  const isDark = theme === "dark";
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setSubscribed(true);
      setNewsletterEmail("");
    } else {
      alert("Please specify a valid email syntax to subscribe!");
    }
  };

  const scrollToSection = (id: string) => {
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

  return (
    <footer className={`border-t relative z-10 py-16 ${
      isDark ? "bg-slate-950 border-white/5 text-white" : "bg-white border-black/5 text-slate-900"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Col 1: Logo and Pitch (4 cols) */}
        <div className="md:col-span-4 space-y-4 text-left">
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center space-x-2 text-left focus:outline-none cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-cyan to-brand-blue p-[1px]">
              <div className={`w-full h-full rounded-lg flex items-center justify-center ${isDark ? "bg-slate-950" : "bg-white"}`}>
                <Database className="w-4.5 h-4.5 text-brand-cyan" />
              </div>
            </div>
            <span className="text-base font-bold tracking-tight">
              Metric<span className="text-brand-cyan">Forge</span>
            </span>
          </button>
          
          <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
            Architecting elite Business Intelligence models, DAX semantic layers, and automated SQL databases for fast operational growth and metrics-driven decisions.
          </p>

          <div className="text-xs text-gray-500 font-mono pt-4">
            <span>© 2026 MetricForge BI. All Rights Reserved.</span>
          </div>
        </div>

        {/* Col 2: Navigation Links (2.5 cols) */}
        <div className="md:col-span-2.5 text-left space-y-3.5">
          <h4 className="text-xs uppercase font-mono tracking-widest text-brand-cyan font-bold">Quick Links</h4>
          <ul className="space-y-2 text-xs font-medium text-gray-500">
            {["home", "about", "services", "portfolio", "skills"].map((sect) => (
              <li key={sect}>
                <button
                  onClick={() => scrollToSection(sect)}
                  className="hover:text-brand-cyan uppercase tracking-wider capitalize text-left cursor-pointer transition-colors"
                >
                  {sect}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Services (2.5 cols) */}
        <div className="md:col-span-2.5 text-left space-y-3.5">
          <h4 className="text-xs uppercase font-mono tracking-widest text-brand-purple font-bold">Services</h4>
          <ul className="space-y-2 text-xs text-gray-500">
            {["Power BI", "Tableau", "Excel Automation", "SQL Optimization", "ETL Pipelines"].map((serv) => (
              <li key={serv}>
                <button
                  onClick={() => scrollToSection("services")}
                  className="hover:text-brand-purple text-left cursor-pointer transition-colors"
                >
                  {serv}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Newsletter Subscription (3 cols) */}
        <div className="md:col-span-3 text-left space-y-3.5">
          <h4 className="text-xs uppercase font-mono tracking-widest text-brand-cyan font-bold">Newsletter</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Get technical articles regarding advanced DAX measures, window CTEs, and Alteryx pipelines direct to your inbox:
          </p>

          <div className="pt-2">
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex relative rounded-xl border border-white/10 overflow-hidden bg-slate-900/40">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="e.g. johndoe@company.com"
                  className="w-full bg-transparent p-3 text-xs text-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="p-3 bg-brand-cyan text-slate-950 transition-all hover:bg-brand-blue hover:text-white cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="p-3 rounded-xl bg-brand-emerald/10 border border-brand-emerald/20 text-xs text-brand-emerald flex items-center space-x-2">
                <CheckCircle2 className="w-4.5 h-4.5" />
                <span>Subscribed successfully!</span>
              </div>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
}
