import { useState } from "react";
import { FAQS } from "../data";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<string | null>("faq-1");

  const toggleFAQ = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 bg-slate-50 relative border-t-2 border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-primary uppercase tracking-widest block mb-3 bg-accent border border-primary/15 px-3 py-1.5 w-max mx-auto">
            YOUR QUESTIONS ANSWERED
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-dark tracking-tight mb-4 uppercase leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-muted text-sm sm:text-base">
            Find immediate answers to standard questions regarding surgical comfort, appointment bookings, and preventative checkups.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isExpanded = expandedId === faq.id;
            
            return (
              <div
                key={faq.id}
                className="bg-white border-2 border-border rounded-none overflow-hidden shadow-sm hover:border-primary transition-all duration-150"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-dark hover:text-primary transition-colors gap-4"
                >
                  <div className="flex gap-3.5 items-center">
                    <HelpCircle className="text-primary flex-shrink-0" size={18} />
                    <span className="text-xs sm:text-sm font-display uppercase tracking-wider">{faq.question}</span>
                  </div>
                  
                  <div className={`p-1.5 bg-accent text-primary border border-primary/20 rounded-none transition-transform duration-200 ${isExpanded ? "rotate-180 bg-primary text-white border-primary" : ""}`}>
                    <ChevronDown size={14} />
                  </div>
                </button>

                {/* Content Panel */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-5 pt-2 text-muted text-xs sm:text-sm leading-relaxed border-t-2 border-slate-100 bg-slate-50/50 font-sans">
                        {faq.answer}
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
