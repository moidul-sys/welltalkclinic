import React, { useState, useEffect, useRef } from "react";
import { TESTIMONIALS } from "../data";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  const minSwipeDistance = 50;

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  // Autoplay functionality
  const startAutoplay = () => {
    stopAutoplay();
    autoplayRef.current = setInterval(() => {
      handleNext();
    }, 5000);
  };

  const stopAutoplay = () => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, []);

  // Touch handlers for mobile swipe support
  const onTouchStart = (e: React.TouchEvent) => {
    stopAutoplay();
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
    startAutoplay();
  };

  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden border-t-2 border-border">
      {/* Visual backdrop quote graphic */}
      <div className="absolute top-10 left-10 text-slate-100 font-display text-[15rem] leading-none select-none pointer-events-none opacity-25">
        “
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-primary uppercase tracking-widest block mb-3 bg-accent border border-primary/15 px-3 py-1.5 w-max mx-auto">
            PATIENT JOURNEYS
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-dark tracking-tight mb-4 uppercase leading-tight">
            What Patients Say
          </h2>
          <p className="text-muted text-sm sm:text-base">
            Read positive real-world testimonials from people who have visited our dentists for whitening, crowns, or surgeries.
          </p>
        </div>

        {/* Carousel Slider Card */}
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onMouseEnter={stopAutoplay}
          onMouseLeave={startAutoplay}
          className="relative bg-white border-2 border-border p-8 sm:p-12 rounded-none shadow-sm overflow-hidden"
        >
          {/* Quote Icon */}
          <div className="text-primary mb-6 bg-accent border border-primary/20 p-3.5 rounded-none w-max flex items-center justify-center">
            <Quote size={20} className="fill-primary text-primary" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              {/* Star Ratings */}
              <div className="flex items-center gap-1">
                {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, idx) => (
                  <Star key={idx} size={18} className="fill-secondary text-secondary" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-base sm:text-lg text-dark leading-relaxed font-bold font-display uppercase tracking-wide">
                "{TESTIMONIALS[activeIndex].text}"
              </p>

              {/* Patient Bio Info */}
              <div className="flex items-center justify-between border-t border-slate-200/60 pt-5 mt-4">
                <div>
                  <h4 className="font-display font-black text-dark text-sm sm:text-base uppercase tracking-wide">
                    {TESTIMONIALS[activeIndex].name}
                  </h4>
                  <span className="text-xs text-primary font-bold uppercase tracking-wider block mt-1 bg-accent border border-primary/10 px-2 py-0.5 w-max">
                    Treatment: {TESTIMONIALS[activeIndex].treatment}
                  </span>
                </div>
                <span className="text-xs text-muted font-bold uppercase tracking-wider">
                  {TESTIMONIALS[activeIndex].date}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Chevron Buttons (Hidden on ultra-small screens) */}
          <div className="absolute bottom-10 right-10 flex gap-2">
            <button
              onClick={handlePrev}
              className="p-3 bg-white border-2 border-border hover:border-primary text-dark rounded-none transition-all shadow-sm active:scale-95 cursor-pointer"
              title="Previous testimonial"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-primary hover:bg-primary/95 text-white border-2 border-primary rounded-none transition-all shadow-sm active:scale-95 cursor-pointer"
              title="Next testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveIndex(idx);
                startAutoplay();
              }}
              className={`h-2 transition-all duration-300 rounded-none ${
                activeIndex === idx ? "w-8 bg-primary" : "w-3 bg-slate-200 hover:bg-slate-300"
              }`}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
