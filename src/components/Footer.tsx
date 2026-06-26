import { CLINIC_INFO } from "../data";
import { Award, Mail, Phone, Clock, MapPin, Heart } from "lucide-react";

interface FooterProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t-2 border-slate-800">
      
      {/* Primary Footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Clinic Intro (5 Cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onScrollTo("home")}>
              <span className="p-2.5 bg-primary text-white rounded-none border border-primary/20 shadow-sm font-black text-lg">
                WC
              </span>
              <div>
                <h3 className="font-display font-black text-white text-lg tracking-tight leading-none uppercase">
                  Well Care
                </h3>
                <span className="text-[10px] text-secondary tracking-widest font-black uppercase block mt-1">
                  DENTAL CLINIC
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-md font-sans">
              {CLINIC_INFO.shortDesc}
            </p>

            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-2 rounded-none w-max border border-emerald-500/20">
              <Clock size={12} />
              <span>Emergency 24/7 Priority Support is active</span>
            </div>
          </div>

          {/* Quick Links (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-black text-xs uppercase tracking-widest border-b border-slate-800 pb-2">Quick Navigation</h4>
            <ul className="space-y-2.5 text-[10px] uppercase font-bold tracking-wider">
              {[
                { label: "Home", id: "home" },
                { label: "About Clinic", id: "about" },
                { label: "Our Services", id: "services" },
                { label: "Why Trust Us", id: "why-us" },
                { label: "Meet Our Doctors", id: "doctors" },
                { label: "Smile Gallery", id: "gallery" },
                { label: "Book Appointment", id: "appointment" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onScrollTo(link.id)}
                    className="hover:text-primary transition-colors cursor-pointer text-left uppercase"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Address & Contact (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-white font-black text-xs uppercase tracking-widest border-b border-slate-800 pb-2">Contact Details</h4>
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-slate-300 leading-relaxed font-sans">{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-primary flex-shrink-0" />
                <span className="text-slate-300">
                  <a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-primary transition-colors font-bold">
                    {CLINIC_INFO.phone}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-primary flex-shrink-0" />
                <span className="text-slate-300">
                  <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-primary transition-colors font-bold">
                    {CLINIC_INFO.email}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5 pt-3 border-t border-slate-800">
                <Clock size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <div className="text-[11px] text-slate-400 space-y-1 font-sans font-bold">
                  <p className="font-black text-xs text-slate-300 uppercase tracking-wide">Operational Hours:</p>
                  <p>{CLINIC_INFO.workingHours.weekdays}</p>
                  <p>{CLINIC_INFO.workingHours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Under Copyright Section */}
      <div className="border-t border-slate-800/80 bg-slate-950/40 py-6 text-center text-xs text-slate-500 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-sans font-bold uppercase tracking-wider text-[10px]">
          <p>© {currentYear} Well Care Dental Clinic. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Designed with</span>
            <Heart size={12} className="text-rose-500 fill-rose-500 animate-pulse" />
            <span>for healthy family smiles.</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
