import { CLINIC_INFO } from "../data";
import { ShieldAlert, Sparkles, Heart } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const pillars = [
    {
      icon: <ShieldAlert className="text-primary" size={24} />,
      title: "Hygienic and Safe",
      desc: "Strict compliance with international sanitation rules using high-grade sterilizers.",
    },
    {
      icon: <Sparkles className="text-primary" size={24} />,
      title: "Latest Technology",
      desc: "Digital diagnostics, pain-free lasers, and high-precision restorative setups.",
    },
    {
      icon: <Heart className="text-primary" size={24} />,
      title: "Patient First Care",
      desc: "Custom personalized treatments designed with ultimate empathy and care.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden border-b border-border">
      {/* Decorative background grid with sharp geometric rules */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Left Side: Dynamic Cards / Feature Pillars */}
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div className="grid sm:grid-cols-1 gap-6">
              {pillars.map((pillar, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-white border-2 border-border p-6 rounded-none flex gap-5 items-start shadow-sm hover:border-primary transition-all duration-150"
                >
                  <div className="p-3 bg-accent border border-primary/20 rounded-none flex-shrink-0 text-primary">
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold uppercase tracking-wider text-dark text-sm sm:text-base mb-1.5">
                      {pillar.title}
                    </h4>
                    <p className="text-muted text-xs sm:text-sm leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Welcome Description */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="max-w-xl">
              <span className="text-xs font-extrabold text-primary uppercase tracking-widest block mb-3 bg-accent px-3 py-1.5 border border-primary/15 w-max">
                ABOUT WELL CARE
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-dark tracking-tight mb-6 uppercase leading-tight">
                {CLINIC_INFO.aboutTitle}
              </h2>
              
              <div className="space-y-4 text-muted leading-relaxed mb-8 font-sans text-sm sm:text-base">
                <p>{CLINIC_INFO.aboutDesc1}</p>
                <p>{CLINIC_INFO.aboutDesc2}</p>
              </div>

              {/* Founder or Doctor Quote Block */}
              <div className="border-l-4 border-primary bg-accent/40 p-6 rounded-none border-y border-r border-border">
                <p className="italic text-dark text-sm mb-4 leading-relaxed font-medium">
                  "Every smile we design represents an unbreakable trust. We don't just treat dental problems; we rebuild your confidence."
                </p>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-dark text-xs uppercase tracking-wide">Dr. Rahul Sharma</span>
                  <span className="text-secondary font-black text-xs">/</span>
                  <span className="text-muted text-xs uppercase tracking-wide font-medium">Chief Dental Surgeon & Founder</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
