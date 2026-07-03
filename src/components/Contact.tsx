import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  Phone,
  Briefcase,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Github,
  Linkedin,
  Twitter,
  Database,
  Users,
  Compass,
  ArrowRight
} from "lucide-react";

interface ContactProps {
  theme: "dark" | "light";
}

export default function Contact({ theme }: ContactProps) {
  const isDark = theme === "dark";

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("$3,000 - $5,000");
  const [projectType, setProjectType] = useState("Power BI Dashboard");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  // Map interactive states
  const [selectedMapNode, setSelectedMapNode] = useState<string>("us");

  const mapNodes = [
    { id: "us", name: "San Francisco Operations", coords: { x: 120, y: 75 }, clients: 18, coreTech: "Azure SQL + Power BI", revenue: "$450k" },
    { id: "uk", name: "London Retail Group", coords: { x: 260, y: 65 }, clients: 12, coreTech: "Tableau + Postgres", revenue: "$310k" },
    { id: "singapore", name: "APAC Logistics Hub", coords: { x: 380, y: 155 }, clients: 8, coreTech: "Python + BigQuery", revenue: "$240k" },
    { id: "tokyo", name: "Tokyo Finance Group", coords: { x: 410, y: 85 }, clients: 5, coreTech: "Power BI + DAX variables", revenue: "$180k" },
    { id: "sydney", name: "Sydney AgriTech Ledger", coords: { x: 430, y: 215 }, clients: 4, coreTech: "Excel VBA + Power Pivot", revenue: "$115k" }
  ];

  const validateForm = () => {
    const nextErrors: { [key: string]: string } = {};

    if (!name.trim()) nextErrors.name = "Full Name is required";
    if (!email.trim()) {
      nextErrors.email = "Email Address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please input a valid email formatting";
    }
    if (!message.trim()) nextErrors.message = "Message cannot be empty";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
      // Simulate submission log
      console.log("SUBMITTED CONDUIT INTEGRATION:", { name, email, company, phone, budget, projectType, message });
    }
  };

  const activeNodeDetails = mapNodes.find((n) => n.id === selectedMapNode) || mapNodes[0];

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xs font-mono uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>COMMUNICATION TERMINAL</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Secure Project Ingestion
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
            Arrange a brief technical strategy session. Fill in the budget and analytics details below, or explore active global clients on the vector map.
          </p>
        </div>

        {/* Form and Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Glassmorphic Contact Intake Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-2xl border text-left relative overflow-hidden transition-all duration-300 ${
              isDark 
                ? "bg-slate-900/40 border-white/5 shadow-2xl" 
                : "bg-white border-black/10 shadow-xl"
            }`}>
              
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-4.5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-gray-400 uppercase block">Full Name *</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                          }}
                          placeholder="e.g. John Doe"
                          className={`w-full p-3.5 rounded-xl text-xs border bg-slate-950/40 text-white focus:outline-none focus:border-brand-cyan transition-all ${
                            errors.name ? "border-red-500" : "border-white/15"
                          }`}
                        />
                        {errors.name && (
                          <span className="text-[10px] text-red-400 font-mono flex items-center space-x-1 mt-1">
                            <AlertCircle className="w-3 h-3" />
                            <span>{errors.name}</span>
                          </span>
                        )}
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-gray-400 uppercase block">Email Address *</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                          }}
                          placeholder="e.g. johndoe@company.com"
                          className={`w-full p-3.5 rounded-xl text-xs border bg-slate-950/40 text-white focus:outline-none focus:border-brand-cyan transition-all ${
                            errors.email ? "border-red-500" : "border-white/15"
                          }`}
                        />
                        {errors.email && (
                          <span className="text-[10px] text-red-400 font-mono flex items-center space-x-1 mt-1">
                            <AlertCircle className="w-3 h-3" />
                            <span>{errors.email}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Company */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-gray-400 uppercase block">Company / Org</label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Apex Retail Group"
                          className="w-full p-3.5 rounded-xl text-xs border border-white/15 bg-slate-950/40 text-white focus:outline-none focus:border-brand-cyan transition-all"
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-gray-400 uppercase block">Phone Contact</label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 019-2834"
                          className="w-full p-3.5 rounded-xl text-xs border border-white/15 bg-slate-950/40 text-white focus:outline-none focus:border-brand-cyan transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Budget */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-gray-400 uppercase block">Project Budget Bracket</label>
                        <select
                          id="contact-budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full p-3.5 rounded-xl text-xs border border-white/15 bg-slate-950 text-white focus:outline-none focus:border-brand-cyan transition-all"
                        >
                          <option value="<$1,000">Less than $1,000</option>
                          <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                          <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                          <option value="$5,000+">$5,000+ Enterprise Retainer</option>
                        </select>
                      </div>

                      {/* Project Type */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-gray-400 uppercase block">Analytics Scope Type</label>
                        <select
                          id="contact-type"
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="w-full p-3.5 rounded-xl text-xs border border-white/15 bg-slate-950 text-white focus:outline-none focus:border-brand-cyan transition-all"
                        >
                          <option value="Power BI Dashboard">Power BI Dashboard Suite</option>
                          <option value="Tableau Storyboard">Tableau Storyboard Design</option>
                          <option value="Excel VBA Automation">Excel VBA / Power Query Automation</option>
                          <option value="Full Suite BI Solution">Full Stack Database + ETL Ingestion</option>
                          <option value="Consulting Retainer">Ongoing Consulting / Retainer basis</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-gray-400 uppercase block">Project Description *</label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors((prev) => ({ ...prev, message: "" }));
                        }}
                        placeholder="Please explain your core business KPIs and existing database structure..."
                        className={`w-full p-3.5 rounded-xl text-xs border bg-slate-950/40 text-white focus:outline-none focus:border-brand-cyan transition-all ${
                          errors.message ? "border-red-500" : "border-white/15"
                        }`}
                      />
                      {errors.message && (
                        <span className="text-[10px] text-red-400 font-mono flex items-center space-x-1 mt-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.message}</span>
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl text-xs font-bold uppercase tracking-widest text-white bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple shadow-lg shadow-brand-blue/20 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center space-x-2"
                      >
                        <span>Transmit Project Proposal</span>
                        <ArrowRight className="w-4 h-4 animate-pulse" />
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-emerald/15 text-brand-emerald border border-brand-emerald/30 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xl font-bold tracking-tight text-white">Proposal Transmitted Securely!</h4>
                      <p className="text-xs text-gray-500 leading-relaxed max-w-md mx-auto">
                        Hi <span className="text-brand-cyan font-bold">{name}</span>, your project parameters regarding <span className="text-brand-purple font-bold">{projectType}</span> have bypassed our queue and been routed to priority review. I will reach out within 12 business hours.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setCompany("");
                        setPhone("");
                        setMessage("");
                      }}
                      className="px-6 py-2.5 rounded-xl border border-white/10 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
                    >
                      Send Another Ingestion Request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Right Column: Embedded Interactive Distribution Map (5 cols) */}
          <div className="lg:col-span-5 h-full">
            <div className={`p-6 rounded-2xl border text-center relative overflow-hidden flex flex-col justify-between min-h-[480px] ${
              isDark ? "bg-slate-900/50 border-white/10" : "bg-white border-black/10 shadow-xl"
            }`}>
              
              <div className="space-y-5">
                <div className="text-left">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Global Coverage Map</span>
                  <h3 className="text-base font-bold tracking-tight">Active Client Distribution</h3>
                </div>

                {/* Vector Map Wrapper Grid representing locations */}
                <div className="absolute inset-x-4 top-20 bottom-36 rounded-xl bg-slate-950 border border-white/5 overflow-hidden flex items-center justify-center">
                  <svg viewBox="0 0 500 250" className="w-full h-full opacity-45">
                    {/* Abstract Earth Continents Polygon Vector */}
                    <path d="M 40 40 L 100 30 L 150 70 L 120 120 L 70 140 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
                    <path d="M 220 50 L 320 40 L 310 110 L 250 140 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
                    <path d="M 330 110 L 420 100 L 440 180 L 360 170 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
                    <path d="M 110 160 L 150 180 L 140 230 L 100 210 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />

                    {/* Dotted connections */}
                    <path d="M 120 75 Q 190 70 260 65" fill="none" stroke="rgba(6,182,212,0.25)" strokeWidth="1" strokeDasharray="3" />
                    <path d="M 260 65 Q 320 110 380 155" fill="none" stroke="rgba(139,92,246,0.25)" strokeWidth="1" strokeDasharray="3" />
                  </svg>

                  {/* Pulsating Map Hot Nodes */}
                  {mapNodes.map((node) => {
                    const isSelected = selectedMapNode === node.id;
                    return (
                      <button
                        key={node.id}
                        onClick={() => setSelectedMapNode(node.id)}
                        className="absolute focus:outline-none cursor-pointer"
                        style={{ left: `${(node.coords.x / 500) * 100}%`, top: `${(node.coords.y / 250) * 100}%` }}
                        title={node.name}
                      >
                        <span className="relative flex h-3.5 w-3.5">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                            isSelected ? "bg-brand-cyan" : "bg-brand-purple"
                          }`}></span>
                          <span className={`relative inline-flex rounded-full h-3.5 w-3.5 border border-white/20 ${
                            isSelected ? "bg-brand-cyan" : "bg-brand-purple"
                          }`}></span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active selected Node KPI card */}
                <div className={`p-4 rounded-xl border text-left space-y-3 absolute bottom-16 inset-x-6 ${
                  isDark ? "bg-slate-950 border-white/10 text-white" : "bg-slate-50 border-black/10 text-slate-800 shadow-sm"
                }`}>
                  <div className="flex justify-between items-center pb-2 border-b border-white/10">
                    <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-wider flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{activeNodeDetails.name}</span>
                    </span>
                    <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-brand-cyan/15 text-brand-cyan uppercase">
                      ACTIVE REGION
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                    <div>
                      <span className="text-[9px] text-gray-500 block">CLIENT VOLUME</span>
                      <span className="font-bold flex items-center space-x-1">
                        <Users className="w-3.5 h-3.5 text-brand-purple" />
                        <span>{activeNodeDetails.clients} Corporates</span>
                      </span>
                    </div>

                    <div>
                      <span className="text-[9px] text-gray-500 block">INGESTED TECH</span>
                      <span className="font-bold text-gray-300 block leading-tight">
                        {activeNodeDetails.coreTech}
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Direct Contact Details */}
              <div className="border-t border-white/10 pt-4 mt-4 text-left space-y-2.5">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Direct Channels</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <a
                    href="mailto:taha.mueed.link@gmail.com"
                    className="flex items-center space-x-2 p-2.5 rounded-xl bg-slate-950/40 border border-white/5 hover:border-brand-cyan/30 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-brand-cyan shrink-0" />
                    <span className="font-mono text-[11px] text-gray-300 truncate" title="taha.mueed.link@gmail.com">
                      taha.mueed.link@gmail.com
                    </span>
                  </a>
                  <a
                    href="tel:+923286424902"
                    className="flex items-center space-x-2 p-2.5 rounded-xl bg-slate-950/40 border border-white/5 hover:border-brand-purple/30 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-brand-purple shrink-0" />
                    <span className="font-mono text-[11px] text-gray-300">
                      +92 3286424902
                    </span>
                  </a>
                </div>
              </div>

              {/* Social Channels row */}
              <div className="flex justify-center space-x-4 border-t border-white/10 pt-4 mt-6">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-800/40 border border-white/5 text-gray-400 hover:text-white hover:border-brand-cyan/40 transition-colors"
                >
                  <Github className="w-4.5 h-4.5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-800/40 border border-white/5 text-gray-400 hover:text-white hover:border-brand-cyan/40 transition-colors"
                >
                  <Linkedin className="w-4.5 h-4.5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-800/40 border border-white/5 text-gray-400 hover:text-white hover:border-brand-cyan/40 transition-colors"
                >
                  <Twitter className="w-4.5 h-4.5" />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
