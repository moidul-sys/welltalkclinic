import { useState, useEffect } from "react";
import { CLINIC_INFO } from "../data";
import { Menu, X, Phone, Clock, ShieldAlert, KeyRound } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onScrollTo: (sectionId: string) => void;
  activeSection: string;
  onOpenDashboard: () => void;
}

export default function Navbar({ onScrollTo, activeSection, onOpenDashboard }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [clinicStatus, setClinicStatus] = useState({ isOpen: true, text: "Open Now" });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);

    // Calculate clinic status
    const updateClinicStatus = () => {
      const now = new Date();
      // India Standard Time (IST) is UTC+5.5.
      // We can get local user time or mock standard operational status.
      const day = now.getDay(); // 0 is Sunday, 1-6 is Mon-Sat
      const hour = now.getHours();

      if (day === 0) {
        // Sunday: 10 AM to 2 PM
        if (hour >= 10 && hour < 14) {
          setClinicStatus({ isOpen: true, text: "Open Now • Sunday Clinic (Ends 2:00 PM)" });
        } else {
          setClinicStatus({ isOpen: false, text: "Closed • Opens Monday 9:00 AM" });
        }
      } else {
        // Mon-Sat: 9 AM to 8 PM
        if (hour >= 9 && hour < 20) {
          setClinicStatus({ isOpen: true, text: "Open Now • Closes at 8:00 PM" });
        } else {
          setClinicStatus({ isOpen: false, text: `Closed • Opens at 9:00 AM` });
        }
      }
    };

    updateClinicStatus();
    const interval = setInterval(updateClinicStatus, 60000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Why Us", id: "why-us" },
    { label: "Doctors", id: "doctors" },
    { label: "Smile Gallery", id: "gallery" },
    { label: "FAQs", id: "faq" },
    { label: "Contact", id: "contact" },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    onScrollTo(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* Emergency Alert Banner */}
      <div className="bg-rose-600 text-white py-2 px-4 text-center text-xs md:text-sm font-bold flex items-center justify-center gap-2 shadow-sm uppercase tracking-wide">
        <ShieldAlert size={16} className="animate-pulse flex-shrink-0" />
        <span>EMERGENCY DENTAL CARE: Call {CLINIC_INFO.phone} for 24/7 Instant Triage & Assistance!</span>
      </div>

      {/* Primary Navigation */}
      <nav
        className={`transition-all duration-300 border-b-2 border-primary ${
          isScrolled
            ? "bg-white py-2.5 shadow-sm"
            : "bg-white py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo & Name */}
            <div className="flex flex-col cursor-pointer" onClick={() => handleNavClick("home")}>
              <div className="flex items-center gap-2.5">
                <span className="p-2 bg-primary text-white font-extrabold text-xl tracking-tight leading-none select-none">
                  WC
                </span>
                <div>
                  <h1 className="font-display font-black text-xl md:text-2xl text-primary tracking-tight leading-none uppercase">
                    Well Care<span className="text-secondary font-medium"> Dental</span>
                  </h1>
                  <span className="text-[9px] text-muted tracking-widest font-bold uppercase block mt-0.5">
                    Family & Cosmetic Care
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop Navigation Link Menu */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-150 rounded-none border-b-2 ${
                    activeSection === item.id
                      ? "text-primary border-primary bg-accent/30"
                      : "text-muted hover:text-primary hover:bg-slate-50 border-transparent"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Right Action Controls */}
            <div className="hidden sm:flex items-center gap-3">
              {/* Live Status Badge */}
              <div className="flex items-center gap-1.5 bg-accent border border-primary/20 px-3 py-1.5 rounded-none text-[10px] font-bold uppercase tracking-wider text-primary">
                <span className={`w-2 h-2 ${clinicStatus.isOpen ? "bg-secondary animate-pulse" : "bg-amber-500"}`} />
                <span>{clinicStatus.text}</span>
              </div>

              {/* Portal access */}
              <button
                onClick={onOpenDashboard}
                className="p-2 text-muted hover:text-primary hover:bg-accent/40 rounded-none transition-colors border border-transparent hover:border-primary/20"
                title="Clinic Portal / Admin Dashboard"
              >
                <KeyRound size={18} />
              </button>

              {/* Appointment Call-to-action */}
              <button
                onClick={() => handleNavClick("appointment")}
                className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-none font-bold text-xs uppercase tracking-wider transition-all duration-150"
              >
                Book Appointment
              </button>
            </div>

            {/* Mobile Actions: Staff & Hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={onOpenDashboard}
                className="p-2 text-muted hover:text-primary rounded-none"
                title="Clinic Portal / Admin Dashboard"
              >
                <KeyRound size={18} />
              </button>
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-none text-muted hover:text-primary hover:bg-slate-50 transition-colors border border-slate-200"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white border-t-2 border-primary px-4 pt-2 pb-6 space-y-1 shadow-sm"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-none text-sm font-bold uppercase tracking-wider transition-colors block border-l-2 ${
                    activeSection === item.id
                      ? "text-primary bg-accent/40 border-primary"
                      : "text-muted hover:text-primary hover:bg-slate-50 border-transparent"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                <div className="flex items-center justify-between px-4 py-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted">Clinic Status:</span>
                  <div className="flex items-center gap-1.5 bg-accent border border-primary/20 px-2 py-0.5 rounded-none text-[9px] font-bold uppercase tracking-wider text-primary">
                    <span className={`w-1.5 h-1.5 ${clinicStatus.isOpen ? "bg-secondary animate-pulse" : "bg-amber-500"}`} />
                    <span>{clinicStatus.text}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-dark py-3 rounded-none font-bold text-xs uppercase tracking-wider transition-colors border border-slate-200"
                  >
                    <Phone size={14} />
                    Call Clinic
                  </a>
                  <button
                    onClick={() => handleNavClick("appointment")}
                    className="bg-primary hover:bg-primary/90 text-white py-3 rounded-none font-bold text-xs uppercase tracking-wider text-center transition-all duration-150"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
