import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS } from "../data";
import { Star, MessageSquare, Quote, ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";

interface TestimonialsProps {
  theme: "dark" | "light";
}

export default function Testimonials({ theme }: TestimonialsProps) {
  const isDark = theme === "dark";
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto loop slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const activeTestimonial = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-24 relative z-10 bg-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-purple/20 bg-brand-purple/5 text-brand-purple text-xs font-mono uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>CLIENT ASSESSMENTS</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Executive Feedback
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
            Reviews from CFOs, Operations Directors, and VP managers who have integrated MetricForge dashboards.
          </p>
        </div>

        {/* Carousel slide card */}
        <div className="max-w-4xl mx-auto relative px-4">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className={`p-6 sm:p-10 rounded-2xl border text-left relative overflow-hidden flex flex-col md:flex-row gap-8 items-center ${
                isDark 
                  ? "bg-slate-900/40 border-white/5 shadow-2xl" 
                  : "bg-white border-black/5 shadow-xl"
              }`}
            >
              {/* Background watermark quote icon */}
              <Quote className="absolute top-4 right-4 w-28 h-28 text-white/[0.02] pointer-events-none" />

              {/* Left side: Profile Photo and Company info */}
              <div className="flex flex-col items-center text-center md:items-start md:text-left shrink-0 space-y-3.5 w-full md:w-44">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border border-brand-cyan/20 bg-slate-800 flex items-center justify-center">
                  <img
                    src={activeTestimonial.image}
                    alt={activeTestimonial.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div>
                  <h4 className={`text-base font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                    {activeTestimonial.name}
                  </h4>
                  <p className="text-xs text-brand-cyan font-mono">{activeTestimonial.role}</p>
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mt-1">
                    {activeTestimonial.company}
                  </span>
                </div>
              </div>

              {/* Right side: Comment, Rating, and Quote text */}
              <div className="space-y-4.5 flex-1 w-full text-center md:text-left">
                {/* Visual Stars */}
                <div className="flex justify-center md:justify-start space-x-1">
                  {[...Array(activeTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className={`text-sm sm:text-base leading-relaxed italic ${isDark ? "text-gray-300" : "text-slate-600"}`}>
                  "{activeTestimonial.comment}"
                </p>

                {/* Verified Tag */}
                <div className="flex items-center justify-center md:justify-start space-x-1.5 text-[9px] font-mono text-gray-500 uppercase">
                  <CheckCircle className="w-3.5 h-3.5 text-brand-emerald shrink-0" />
                  <span>Verified CFO Signed Deliverable</span>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Carousel Buttons */}
          <div className="flex justify-center space-x-3.5 mt-8">
            <button
              onClick={handlePrev}
              className={`p-2 rounded-xl border transition-colors cursor-pointer focus:outline-none ${
                isDark
                  ? "bg-slate-900/40 border-white/5 text-gray-400 hover:text-white"
                  : "bg-white border-black/5 text-slate-600 hover:text-slate-900 shadow-sm"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Slider dots indicator */}
            <div className="flex items-center space-x-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
                    activeIndex === i ? "bg-brand-cyan w-6" : "bg-slate-800"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className={`p-2 rounded-xl border transition-colors cursor-pointer focus:outline-none ${
                isDark
                  ? "bg-slate-900/40 border-white/5 text-gray-400 hover:text-white"
                  : "bg-white border-black/5 text-slate-600 hover:text-slate-900 shadow-sm"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
