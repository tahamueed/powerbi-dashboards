import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Database, PhoneCall, Sparkles, Server, Check } from "lucide-react";

// Component imports
import BackgroundElements from "./components/BackgroundElements";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import InteractiveDashboardGallery from "./components/InteractiveDashboardGallery";
import Skills from "./components/Skills";
import Tools from "./components/Tools";
import WorkProcess from "./components/WorkProcess";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Blog from "./components/Blog";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  // Theme state: dark mode is premium and standard, with optional light toggle
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadPercentage, setLoadPercentage] = useState<number>(0);
  const [loadMetric, setLoadMetric] = useState<string>("Initializing Datasets");

  // Toggle theme callback
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Simulated professional portal loader
  useEffect(() => {
    const metrics = [
      "Initializing Ingestion Node",
      "Connecting Database Clusters",
      "Validating Star Schema Schemas",
      "Compiling DAX Semantic measures",
      "Optimizing Visual Cache layers",
      "100% Star-Schema Secured"
    ];

    const totalDuration = 2400; // ms
    const step = 50; // ms
    const increment = 100 / (totalDuration / step);

    let progress = 0;
    const interval = setInterval(() => {
      progress += increment;
      if (progress >= 100) {
        setLoadPercentage(100);
        setLoadMetric(metrics[metrics.length - 1]);
        clearInterval(interval);
        setTimeout(() => {
          setIsLoading(false);
        }, 400);
      } else {
        setLoadPercentage(Math.round(progress));
        // Pick corresponding status text
        const metricIndex = Math.min(
          metrics.length - 1,
          Math.floor((progress / 100) * metrics.length)
        );
        setLoadMetric(metrics[metricIndex]);
      }
    }, step);

    return () => clearInterval(interval);
  }, []);

  const isDark = theme === "dark";

  return (
    <div className={`relative transition-colors duration-1000 min-h-screen selection:bg-brand-cyan selection:text-slate-950 ${
      isDark ? "bg-dark-bg text-white" : "bg-slate-50 text-slate-800"
    }`}>
      
      {/* Cinematic Technical Loading Portal */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[200] bg-dark-bg flex flex-col items-center justify-center font-sans text-white p-6"
          >
            {/* Ambient Background Glow inside loader */}
            <div className="absolute w-[350px] h-[350px] bg-brand-cyan/10 blur-[100px] rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            <div className="space-y-6 text-center max-w-sm relative z-10">
              {/* Pulsing Loading Logo */}
              <motion.div
                animate={{ scale: [1, 1.05, 1], rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-cyan via-brand-blue to-brand-purple p-[1px] mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.3)]"
              >
                <div className="w-full h-full rounded-2xl bg-dark-bg flex items-center justify-center">
                  <Database className="w-8 h-8 text-brand-cyan" />
                </div>
              </motion.div>

              {/* Progress counter text */}
              <div className="space-y-2">
                <span className="text-3xl font-extrabold tracking-tight block font-mono">
                  {loadPercentage}%
                </span>
                <span className="text-[10px] tracking-widest uppercase font-mono text-brand-cyan flex items-center justify-center space-x-1.5">
                  <Server className="w-3.5 h-3.5 animate-pulse text-brand-cyan" />
                  <span>{loadMetric}</span>
                </span>
              </div>

              {/* Progress loading track line */}
              <div className="w-64 h-[2px] bg-slate-800 rounded-full mx-auto overflow-hidden border border-white/5">
                <div
                  style={{ width: `${loadPercentage}%` }}
                  className="h-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple transition-all duration-75"
                />
              </div>

              {/* Verified Badge */}
              <div className="text-[9px] font-mono text-gray-500 uppercase flex items-center justify-center space-x-1">
                <Check className="w-3 h-3 text-brand-emerald" />
                <span>ALL METRIC COGNITION SECURED</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Portfolio Components Render */}
      {!isLoading && (
        <div className="relative">
          {/* Global hardware-accelerated animated backgrounds */}
          <BackgroundElements theme={theme} />

          {/* Sticky Header Nav */}
          <Navbar theme={theme} toggleTheme={toggleTheme} />

          {/* Main sections */}
          <main className="relative z-10 w-full overflow-hidden">
            <Hero theme={theme} />
            <About theme={theme} />
            <Services theme={theme} />
            <Portfolio theme={theme} />
            <InteractiveDashboardGallery theme={theme} />
            <Skills theme={theme} />
            <Tools theme={theme} />
            <WorkProcess theme={theme} />
            <Testimonials theme={theme} />
            <Pricing theme={theme} />
            <Blog theme={theme} />
            <FAQ theme={theme} />
            <Contact theme={theme} />
          </main>

          {/* Footer content */}
          <Footer theme={theme} />

          {/* Sticky CTA float bubble */}
          <button
            onClick={() => {
              // Scroll directly to contact section and prefill custom strategy retainer
              const budgetSelect = document.getElementById("contact-budget") as HTMLSelectElement;
              const typeSelect = document.getElementById("contact-type") as HTMLSelectElement;
              const messageTextarea = document.getElementById("contact-message") as HTMLTextAreaElement;

              if (budgetSelect && typeSelect && messageTextarea) {
                budgetSelect.value = "$5,000+";
                typeSelect.value = "Consulting Retainer";
                messageTextarea.value = "Hi Taha, let's schedule a 15-minute BI optimization strategy review to align on our database structure.";
              }

              const contactSec = document.getElementById("contact");
              if (contactSec) {
                const offset = 80;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = contactSec.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                  top: offsetPosition,
                  behavior: "smooth"
                });
              }
            }}
            className="fixed bottom-6 right-6 z-40 p-4 rounded-2xl bg-gradient-to-tr from-brand-cyan via-brand-blue to-brand-purple text-white shadow-2xl shadow-brand-blue/30 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer flex items-center space-x-2 border border-white/10 group"
          >
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </div>
            <PhoneCall className="w-4.5 h-4.5" />
            <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline-block">Consult Now</span>
          </button>
        </div>
      )}

    </div>
  );
}
