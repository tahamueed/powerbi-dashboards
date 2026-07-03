import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS } from "../data";
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, MessageSquare } from "lucide-react";

interface FAQProps {
  theme: "dark" | "light";
}

export default function FAQ({ theme }: FAQProps) {
  const isDark = theme === "dark";
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xs font-mono uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>EXPERT RESOLUTION CENTER</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Frequently Asked Questions
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
            Review quick explanations regarding operational compliance, database gateways, and dynamic formula migrations.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="max-w-3xl mx-auto space-y-4.5 text-left">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? isDark
                      ? "bg-slate-900/60 border-brand-cyan shadow-lg shadow-brand-cyan/5"
                      : "bg-white border-brand-blue shadow-lg shadow-brand-blue/5"
                    : isDark
                    ? "bg-slate-900/30 border-white/5"
                    : "bg-white border-black/5 shadow-sm"
                }`}
              >
                {/* Header question button */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 sm:p-6 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-start space-x-3.5">
                    <div className={`p-1.5 rounded-lg shrink-0 border ${
                      isOpen
                        ? "bg-brand-cyan/15 border-brand-cyan/30 text-brand-cyan"
                        : "bg-slate-800/40 border-white/5 text-gray-500"
                    }`}>
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <span className={`text-xs sm:text-sm font-bold tracking-tight pr-4 leading-snug ${
                      isOpen
                        ? "text-brand-cyan"
                        : isDark
                        ? "text-white group-hover:text-white"
                        : "text-slate-900"
                    }`}>
                      {faq.question}
                    </span>
                  </div>

                  {/* Arrow Indicator */}
                  <div className="shrink-0 text-gray-500">
                    {isOpen ? <ChevronUp className="w-4.5 h-4.5 text-brand-cyan" /> : <ChevronDown className="w-4.5 h-4.5" />}
                  </div>
                </button>

                {/* Animated Collapsible Panel Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm leading-relaxed text-gray-500 border-t border-white/5">
                        <p>{faq.answer}</p>
                        
                        <div className="flex items-center space-x-2.5 pt-4 mt-4 border-t border-dashed border-white/5 text-[9px] font-mono">
                          <span className="text-gray-500 uppercase">Category:</span>
                          <span className="text-brand-purple font-bold uppercase">{faq.category}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
