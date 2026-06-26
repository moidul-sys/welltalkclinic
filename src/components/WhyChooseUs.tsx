import { WHY_CHOOSE_US, STATS } from "../data";
import { Check, Star, Award, Shield, Users } from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseUs() {
  const statIcons = [
    <Users className="text-secondary mb-2" size={28} />,
    <Award className="text-secondary mb-2" size={28} />,
    <Shield className="text-secondary mb-2" size={28} />,
    <Star className="text-secondary mb-2" size={28} />,
  ];

  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-primary uppercase tracking-widest block mb-3 bg-accent border border-primary/15 px-3 py-1.5 w-max mx-auto">
            PATIENT COMFORT FIRST
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-dark tracking-tight mb-4 uppercase leading-tight">
            Why Patients Trust Well Care
          </h2>
          <p className="text-muted text-sm sm:text-base">
            We are dedicated to maintaining the highest clinical guidelines and delivering top-tier treatments inside a warm, welcoming environment.
          </p>
        </div>

        {/* Bento Grid Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white border-2 border-border hover:border-primary p-6 rounded-none text-center flex flex-col items-center justify-center shadow-sm hover:shadow-md transition-all duration-150 group"
            >
              <div className="p-3 bg-accent rounded-none border border-primary/10 mb-3 flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                {statIcons[idx]}
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black text-primary tracking-tight uppercase">
                {stat.value}
              </h3>
              <p className="text-muted text-[10px] sm:text-xs font-black uppercase tracking-wider mt-1.5">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Custom Trust Points Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((point, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white border-2 border-border p-6 rounded-none hover:bg-accent/15 hover:border-primary transition-all duration-150"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-5 h-5 bg-accent text-primary border border-primary/20 rounded-none flex items-center justify-center flex-shrink-0">
                  <Check size={11} className="stroke-[3]" />
                </div>
                <h4 className="font-display font-bold uppercase tracking-wider text-dark text-xs sm:text-sm">
                  {point.title}
                </h4>
              </div>
              <p className="text-muted text-xs leading-relaxed font-sans">
                {point.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
