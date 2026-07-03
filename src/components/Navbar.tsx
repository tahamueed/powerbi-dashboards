import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon, Database, ChevronRight } from "lucide-react";

interface NavbarProps {
  theme: "dark" | "light";
  toggleTheme: () => void;
}

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  const menuItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Portfolio", id: "portfolio" },
    { label: "Skills", id: "skills" },
    { label: "Gallery", id: "gallery" },
    { label: "Process", id: "process" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Pricing", id: "pricing" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Is scrolled state for solid background
      setIsScrolled(window.scrollY > 20);

      // Scroll progress percentage calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // Detect active section
      const scrollPosition = window.scrollY + 160; // offset
      for (const item of menuItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const isDark = theme === "dark";

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-[3px] z-[100] pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        id="navbar-container"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? isDark
              ? "bg-dark-bg/80 backdrop-blur-md border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
              : "bg-white/85 backdrop-blur-md border-b border-black/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.05)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center space-x-2.5 text-left focus:outline-none cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-tr from-brand-cyan to-brand-blue p-[1px] group-hover:scale-105 transition-transform duration-300">
              <div className={`w-full h-full rounded-lg flex items-center justify-center ${isDark ? "bg-dark-bg" : "bg-white"}`}>
                <Database className="w-5 h-5 text-brand-cyan group-hover:text-brand-blue transition-colors duration-300" />
              </div>
            </div>
            <div>
              <span className={`text-lg font-bold tracking-tight block ${isDark ? "text-white" : "text-slate-900"}`}>
                Metric<span className="text-brand-cyan">Forge</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest font-mono text-gray-500 block">
                BI Architect
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {menuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3 py-1.5 text-xs font-medium uppercase tracking-wider rounded-md transition-colors duration-300 focus:outline-none cursor-pointer ${
                    isActive
                      ? isDark
                        ? "text-brand-cyan"
                        : "text-brand-blue"
                      : isDark
                      ? "text-gray-400 hover:text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className={`absolute bottom-0 left-2 right-2 h-[2px] rounded-full ${
                        isDark ? "bg-brand-cyan" : "bg-brand-blue"
                      }`}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Button & Theme Switcher */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all duration-300 focus:outline-none cursor-pointer border ${
                isDark
                  ? "bg-slate-900/40 border-white/10 text-yellow-400 hover:bg-slate-900 hover:border-yellow-400/50"
                  : "bg-slate-100 border-black/10 text-brand-purple hover:bg-slate-200 hover:border-brand-purple/50"
              }`}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* CTA button */}
            <button
              onClick={() => scrollToSection("contact")}
              className="relative px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider overflow-hidden group focus:outline-none cursor-pointer"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple transition-all duration-300 group-hover:opacity-90" />
              <span className="absolute inset-[1px] rounded-[7px] bg-dark-bg transition-colors duration-300 group-hover:bg-transparent" />
              <span className="relative z-10 text-white flex items-center space-x-1 group-hover:text-white transition-colors duration-300">
                <span>Hire Developer</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
              </span>
            </button>
          </div>

          {/* Mobile Buttons (Theme + Hamburger) */}
          <div className="flex items-center space-x-3 xl:hidden">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all duration-300 focus:outline-none cursor-pointer border ${
                isDark
                  ? "bg-slate-900/40 border-white/10 text-yellow-400 hover:bg-slate-900"
                  : "bg-slate-100 border-black/10 text-brand-purple hover:bg-slate-200"
              }`}
            >
              {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg border transition-colors duration-300 focus:outline-none cursor-pointer ${
                isDark
                  ? "bg-slate-900/40 border-white/10 text-gray-400 hover:text-white"
                  : "bg-slate-100 border-black/10 text-slate-600 hover:text-slate-900"
              }`}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`fixed inset-x-0 top-[60px] z-40 xl:hidden border-b shadow-2xl ${
              isDark
                ? "bg-dark-bg/95 backdrop-blur-lg border-white/10"
                : "bg-white/95 backdrop-blur-lg border-black/10"
            }`}
          >
            <div className="px-4 py-6 space-y-3 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-2">
                {menuItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? isDark
                            ? "bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20"
                            : "bg-brand-blue/10 text-brand-blue border border-brand-blue/20"
                          : isDark
                          ? "bg-white/5 text-gray-300 hover:bg-white/10"
                          : "bg-black/5 text-slate-700 hover:bg-black/10"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple text-center text-xs font-bold uppercase tracking-widest text-white shadow-lg focus:outline-none cursor-pointer"
                >
                  Hire Me Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
