import { CLINIC_INFO } from "../data";
import { Phone, Calendar, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const features = [
    "Experienced Dentists",
    "Modern Equipment",
    "Affordable Treatment",
    "Emergency Dental Care",
    "Same Day Consultation"
  ];

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center geometric-gradient overflow-hidden border-b-2 border-primary">
      {/* Crisp background accents */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-accent/40 opacity-70 pointer-events-none border-l border-b border-primary/10" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-primary/5 opacity-50 pointer-events-none border-t border-r border-primary/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left: Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent text-primary rounded-none text-xs font-extrabold uppercase tracking-widest mb-6 w-max border border-primary/20"
            >
              <span className="w-1.5 h-1.5 bg-secondary" />
              <span>{CLINIC_INFO.tagline}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-dark leading-[1.1] tracking-tight mb-6 uppercase"
            >
              Healthy Smiles <br />
              <span className="text-primary font-black block mt-1">
                Start Here
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-muted leading-relaxed max-w-xl mb-8 font-sans"
            >
              Professional dental care for children, adults, and families. Experience pain-free treatments with advanced technology. We focus on structural beauty and health.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <button
                onClick={onBookClick}
                className="flex items-center gap-2 bg-primary hover:bg-primary/95 text-white px-8 py-4 rounded-none font-bold uppercase tracking-wider text-xs transition-all duration-150"
              >
                <Calendar size={14} />
                <span>Book Appointment</span>
              </button>

              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="flex items-center gap-2 bg-white hover:bg-slate-50 text-dark border-2 border-primary px-8 py-4 rounded-none font-bold uppercase tracking-wider text-xs transition-all duration-150"
              >
                <Phone size={14} className="text-secondary" />
                <span>Call Now</span>
              </a>
            </motion.div>

            {/* Features Checkmarks Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 border-t border-border pt-8"
            >
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-dark font-bold text-sm uppercase tracking-wide">
                  <span className="text-secondary text-base font-black">✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Hero Right: Modern clinic mockup frame / image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, x: 10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Backglow geometric outline block */}
              <div className="absolute inset-0 border-2 border-dashed border-secondary/30 translate-x-3 translate-y-3 pointer-events-none" />
              
              {/* Image Frame Container */}
              <div className="relative bg-white p-3 rounded-none shadow-md border-2 border-primary overflow-hidden">
                <img
                  src={CLINIC_INFO.images.hero}
                  alt="Well Care Dental Clinic Interior"
                  className="rounded-none w-full object-cover aspect-[4/3] sm:aspect-square lg:aspect-[4/5] object-center border border-border"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid Clinic Feature badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-none border-2 border-primary shadow-sm flex items-center gap-3">
                  <div className="p-2.5 bg-accent text-primary rounded-none border border-primary/20">
                    <span className="text-secondary text-sm font-black">✓</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-dark text-xs uppercase tracking-wider">ISO Certified Safety</h4>
                    <p className="text-[11px] text-muted leading-none mt-0.5 uppercase tracking-wide">100% Sterile Clinic System</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
