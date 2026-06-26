import { useState } from "react";
import { SERVICES } from "../data";
import { Service } from "../types";
import {
  Activity,
  Sparkles,
  ShieldCheck,
  HeartPulse,
  Layers,
  Smile,
  Baby,
  Scissors,
  FileHeart,
  Award,
  Search,
  Check,
  Calendar,
  X,
  Plus
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Icon mapping dictionary
const iconMap: Record<string, any> = {
  Activity,
  Sparkles,
  ShieldCheck,
  HeartPulse,
  Layers,
  Smile,
  Baby,
  Scissors,
  FileHeart,
  Award,
};

interface ServicesProps {
  onBookService: (serviceTitle: string) => void;
}

export default function Services({ onBookService }: ServicesProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const categories = ["All", "General", "Cosmetic", "Restorative", "Surgical"];

  // Filter and search logic
  const filteredServices = SERVICES.filter((service) => {
    const matchesCategory = selectedCategory === "All" || service.category === selectedCategory;
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderIcon = (iconName: string) => {
    const IconComp = iconMap[iconName] || Activity;
    return <IconComp className="text-primary" size={24} />;
  };

  return (
    <section id="services" className="py-24 bg-slate-50 relative border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-primary uppercase tracking-widest block mb-3 bg-accent border border-primary/15 px-3 py-1.5 w-max mx-auto">
            COMPREHENSIVE TREATMENT
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-dark tracking-tight mb-4 uppercase">
            Our Dental Services
          </h2>
          <p className="text-muted text-sm sm:text-base">
            Providing top-tier dental therapies using high-resolution precision diagnostics. Click on any card to see a list of individual procedures and details.
          </p>
        </div>

        {/* Filter & Search Bar Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-white p-5 rounded-none shadow-sm border-2 border-border">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2.5 rounded-none text-xs font-extrabold uppercase tracking-wider transition-all border ${
                  selectedCategory === category
                    ? "bg-primary text-white border-primary"
                    : "text-muted hover:text-primary hover:bg-slate-50 border-border"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
            <input
              type="text"
              placeholder="Search treatments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border-2 border-border rounded-none text-xs uppercase font-bold tracking-wide focus:outline-none focus:border-primary transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-dark"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Grid of Cards */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedService(service)}
                className="bg-white border-2 border-border hover:border-primary p-6 rounded-none shadow-sm hover:shadow-md transition-all duration-150 cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-accent rounded-none group-hover:bg-primary group-hover:text-white transition-colors duration-150 flex-shrink-0 border border-primary/10">
                      <div className="group-hover:scale-105 transition-transform duration-150">
                        {renderIcon(service.iconName)}
                      </div>
                    </div>
                    <span className="text-[9px] uppercase font-bold text-primary bg-accent border border-primary/15 px-2.5 py-1 rounded-none">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-dark text-base sm:text-lg mb-2 group-hover:text-primary transition-colors uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-muted text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4 mt-auto">
                  <span className="text-xs font-extrabold text-primary flex items-center gap-1 uppercase tracking-wider">
                    <Plus size={14} className="text-secondary" /> View Procedures
                  </span>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookService(service.title);
                    }}
                    className="p-2.5 bg-slate-100 hover:bg-primary text-dark hover:text-white rounded-none border border-border hover:border-primary transition-all"
                    title={`Book appointment for ${service.title}`}
                  >
                    <Calendar size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search State */}
        {filteredServices.length === 0 && (
          <div className="text-center py-16 bg-white border-2 border-border rounded-none mt-6">
            <p className="text-muted text-sm font-bold uppercase tracking-wider mb-2">No treatments matching your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="text-primary font-bold uppercase tracking-wider text-xs hover:underline"
            >
              Clear filters and search
            </button>
          </div>
        )}

        {/* Expanded Service Dialog Overlay */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/45 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 10 }}
                className="bg-white rounded-none w-full max-w-lg shadow-xl overflow-hidden border-2 border-primary relative max-h-[90vh] flex flex-col"
              >
                {/* Modal Header */}
                <div className="p-6 border-b-2 border-primary flex items-center justify-between bg-accent">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-primary text-white rounded-none border border-primary">
                      {renderIcon(selectedService.iconName)}
                    </div>
                    <div>
                      <h3 className="font-display font-black text-dark text-lg uppercase tracking-tight">
                        {selectedService.title}
                      </h3>
                      <span className="text-[10px] uppercase font-black text-primary tracking-widest block mt-0.5">
                        {selectedService.category} Dentistry System
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="p-2 text-muted hover:text-dark bg-white border-2 border-border hover:border-primary transition-colors rounded-none"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6 space-y-6 overflow-y-auto flex-1">
                  <div>
                    <h4 className="text-[10px] font-black text-muted uppercase tracking-wider mb-2">Overview description</h4>
                    <p className="text-dark text-sm leading-relaxed">
                      {selectedService.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-black text-muted uppercase tracking-wider mb-3">Included Procedures & Details</h4>
                    <ul className="space-y-3">
                      {selectedService.details.map((detail, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start text-dark text-xs sm:text-sm">
                          <Check size={16} className="text-secondary mt-0.5 flex-shrink-0 font-extrabold" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-6 border-t-2 border-border bg-slate-50 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="w-full sm:w-1/2 border-2 border-border hover:border-dark hover:bg-white text-dark font-bold py-3 rounded-none text-xs uppercase tracking-wider transition-colors"
                  >
                    Back to Catalog
                  </button>
                  <button
                    onClick={() => {
                      onBookService(selectedService.title);
                      setSelectedService(null);
                    }}
                    className="w-full sm:w-1/2 bg-primary hover:bg-primary/95 text-white font-bold py-3 rounded-none text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    <Calendar size={14} />
                    <span>Book Treatment</span>
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        
      </div>
    </section>
  );
}
