import { PRICING_PLANS } from "../data";
import { Check, DollarSign, Sparkles, HelpCircle, AlertCircle } from "lucide-react";

interface PricingProps {
  theme: "dark" | "light";
}

export default function Pricing({ theme }: PricingProps) {
  const isDark = theme === "dark";

  const handleCtaClick = (planName: string) => {
    // Smooth scroll to contact form and preset project budget/type
    const budgetSelect = document.getElementById("contact-budget") as HTMLSelectElement;
    const typeSelect = document.getElementById("contact-type") as HTMLSelectElement;
    const messageTextarea = document.getElementById("contact-message") as HTMLTextAreaElement;

    if (budgetSelect && typeSelect && messageTextarea) {
      if (planName.includes("Starter")) {
        budgetSelect.value = "$1,000 - $3,000";
        typeSelect.value = "Power BI Dashboard";
        messageTextarea.value = "Hi, I am interested in the Starter BI Pack consultation. I'd like to get more information on dynamic dashboard building.";
      } else if (planName.includes("Professional")) {
        budgetSelect.value = "$3,000 - $5,000";
        typeSelect.value = "Full Suite BI Solution";
        messageTextarea.value = "Hi, I am interested in the Professional Analytics Suite consultation. I want to build multiple integrated reports and optimize our database.";
      } else {
        budgetSelect.value = "$5,000+";
        typeSelect.value = "Consulting Retainer";
        messageTextarea.value = "Hi, we are interested in the Enterprise BI Retainer. Let's arrange a brief call to align on our global operations analytics objectives.";
      }

      // Scroll to contact form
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
    } else {
      alert(`✨ Plan Consultation requested for "${planName}"! Please scroll to the Contact form below and specify your project scope!`);
    }
  };

  return (
    <section id="pricing" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xs font-mono uppercase tracking-wider">
            <DollarSign className="w-3.5 h-3.5" />
            <span>FINANCIAL ARRANGEMENTS</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Sleek, Transparent Pricing
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mx-auto rounded-full" />
          <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-slate-600"}`}>
            Pick an analytics container package tailored to your direct operational scope. Retainer SLAs available upon consultation.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.badge === "Most Popular";
            const isCyan = plan.color === "cyan";
            const isPurple = plan.color === "purple";

            return (
              <div
                key={plan.name}
                className={`p-6 sm:p-8 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${
                  isPopular
                    ? isDark
                      ? "bg-slate-900/60 border-brand-blue shadow-[0_15px_35px_rgba(59,130,246,0.15)] scale-[1.03]"
                      : "bg-white border-brand-blue shadow-[0_15px_35px_rgba(0,0,0,0.08)] scale-[1.03]"
                    : isDark
                    ? "bg-slate-900/40 border-white/5 hover:border-white/10"
                    : "bg-white border-black/5 hover:border-black/10 shadow-sm"
                }`}
              >
                {/* Popular highlighting card banner */}
                {plan.badge && (
                  <span className={`absolute top-4 right-4 px-2.5 py-1 rounded-full text-[9px] font-mono tracking-widest uppercase font-bold text-white ${
                    isPopular ? "bg-brand-blue animate-pulse" : isPurple ? "bg-brand-purple" : "bg-brand-cyan"
                  }`}>
                    {plan.badge}
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className={`text-lg font-extrabold tracking-tight mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                      {plan.name}
                    </h3>
                    <p className="text-xs text-gray-500 leading-normal">
                      {plan.desc}
                    </p>
                  </div>

                  {/* Price display */}
                  <div className="flex items-baseline space-x-1 py-4 border-y border-white/5">
                    <span className={`text-4xl font-extrabold tracking-tighter ${
                      isCyan ? "text-brand-cyan" : isPurple ? "text-brand-purple" : "text-brand-blue"
                    }`}>
                      {plan.price}
                    </span>
                    <span className="text-xs text-gray-500 font-mono">/ {plan.billing}</span>
                  </div>

                  {/* Features list */}
                  <div className="space-y-3 pt-2">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Deliverables list:</span>
                    <ul className="space-y-2.5">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start space-x-2.5 text-xs">
                          <Check className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isCyan ? "text-brand-cyan" : isPurple ? "text-brand-purple" : "text-brand-blue"
                          }`} />
                          <span className={isDark ? "text-gray-300" : "text-slate-700"}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Call to action button */}
                <div className="pt-8 mt-6 border-t border-white/5">
                  <button
                    onClick={() => handleCtaClick(plan.name)}
                    className={`w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest text-center transition-all cursor-pointer ${
                      isPopular
                        ? "bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple text-white shadow-lg shadow-brand-blue/20 hover:opacity-90 hover:scale-[1.01]"
                        : isDark
                        ? "bg-white/5 hover:bg-white/10 border border-white/10 text-white hover:border-brand-cyan/40"
                        : "bg-slate-100 hover:bg-slate-200 border border-black/10 text-slate-700 hover:border-brand-blue/40"
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Safe-to-buy notes footer banner */}
        <div className={`mt-12 p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-center gap-3 max-w-3xl mx-auto text-xs ${
          isDark ? "bg-slate-900/30 border-white/5" : "bg-slate-100/50 border-black/5"
        }`}>
          <AlertCircle className="w-5 h-5 text-brand-cyan shrink-0" />
          <span className="text-gray-500 text-center sm:text-left">
            Have custom compliance, VPN, or direct SQL ingestion setups? We provide fully structured custom contract retainers. Let's arrange a brief security review.
          </span>
        </div>

      </div>
    </section>
  );
}
