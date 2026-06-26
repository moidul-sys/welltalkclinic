import { useState } from "react";
import { GALLERY } from "../data";
import { GalleryItem } from "../types";
import { Eye, X, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories = ["All", "Clinic", "Equipment"];

  const filteredGallery = GALLERY.filter((item) => {
    return activeTab === "All" || item.category === activeTab;
  });

  return (
    <section id="gallery" className="py-24 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-primary uppercase tracking-widest block mb-3 bg-accent border border-primary/15 px-3 py-1.5 w-max mx-auto">
            VISIT OUR CLINIC
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-dark tracking-tight mb-4 uppercase leading-tight">
            Clinic Gallery
          </h2>
          <p className="text-muted text-sm sm:text-base">
            Take a visual tour of Well Care Dental Clinic. We pride ourselves on clean layouts, state-of-the-art dental chairs, and welcoming interiors.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2.5 rounded-none text-xs font-extrabold uppercase tracking-widest border transition-all ${
                activeTab === cat
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "text-muted hover:text-primary hover:bg-slate-50 border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Layout */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedImage(item)}
                className="group relative bg-slate-100 rounded-none overflow-hidden aspect-[4/3] cursor-pointer shadow-sm border-2 border-border"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay hover effect */}
                <div className="absolute inset-0 bg-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-6">
                  <div className="self-end p-2 bg-primary text-white rounded-none border border-primary">
                    <Eye size={16} />
                  </div>
                  
                  <div>
                    <span className="text-[9px] text-secondary uppercase font-extrabold tracking-widest block mb-1">
                      {item.category} SHOWCASE
                    </span>
                    <h4 className="text-white font-extrabold text-sm uppercase tracking-wide">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/85 backdrop-blur-sm"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-none bg-black border-2 border-primary shadow-xl flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Top Close Bar */}
                <div className="absolute top-4 right-4 z-10">
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="p-2.5 bg-black/60 hover:bg-black/80 text-white rounded-none transition-colors border border-white/20"
                  >
                    <X size={18} />
                  </button>
                </div>

                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[75vh] object-contain"
                  referrerPolicy="no-referrer"
                />

                {/* Caption Bar */}
                <div className="p-5 bg-dark text-white flex items-center gap-4 border-t-2 border-primary">
                  <div className="p-2.5 bg-primary text-white rounded-none border border-primary/20">
                    <ImageIcon size={16} />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-sm uppercase tracking-wide">{selectedImage.title}</h4>
                    <span className="text-[10px] text-secondary font-black uppercase tracking-wider block mt-0.5">
                      Category: {selectedImage.category} System
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
