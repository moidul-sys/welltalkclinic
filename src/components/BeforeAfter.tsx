import { useState, useRef, useEffect } from "react";
import { BEFORE_AFTER_CASES } from "../data";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = BEFORE_AFTER_CASES[0];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section id="before-after" className="py-24 bg-slate-50 border-y-2 border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-primary uppercase tracking-widest block mb-3 bg-accent border border-primary/15 px-3 py-1.5 w-max mx-auto">
            SMILE MAKEOVERS
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-dark tracking-tight mb-4 uppercase leading-tight">
            Smile Transformations
          </h2>
          <p className="text-muted text-sm sm:text-base">
            Drag the slider handle left and right to inspect the stunning before-and-after results of our customized dental alignments and aesthetics.
          </p>
        </div>

        {/* Interactive Comparison Component */}
        <div className="grid lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Text Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent text-primary border border-primary/20 rounded-none text-xs font-extrabold uppercase tracking-wide">
              <Sparkles size={13} className="text-secondary" />
              <span>Real Patient Outcome</span>
            </div>
            
            <h3 className="text-2xl font-display font-black text-dark leading-snug uppercase tracking-wide">
              {activeCase.treatment}
            </h3>
            
            <p className="text-muted text-sm sm:text-base leading-relaxed font-sans">
              {activeCase.description}
            </p>

            {/* Manual Toggle Buttons for accessibility */}
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                onClick={() => setSliderPosition(15)}
                className="px-4 py-2.5 bg-white border-2 border-border hover:border-dark text-dark text-xs font-bold uppercase tracking-wider rounded-none shadow-sm transition-all"
              >
                Before (Stained)
              </button>
              <button
                onClick={() => setSliderPosition(85)}
                className="px-4 py-2.5 bg-primary hover:bg-primary/95 text-white text-xs font-bold uppercase tracking-wider rounded-none shadow-sm transition-all"
              >
                After (Aligned)
              </button>
              <button
                onClick={() => setSliderPosition(50)}
                className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-dark text-xs font-bold uppercase tracking-wider rounded-none shadow-sm transition-all"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Slider Container */}
          <div className="lg:col-span-7 flex justify-center">
            <div
              ref={containerRef}
              className="relative w-full max-w-md aspect-square rounded-none overflow-hidden shadow-md border-4 border-primary select-none cursor-ew-resize"
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
            >
              {/* BEFORE IMAGE (Always visible in background) */}
              <img
                src={activeCase.beforeImage}
                alt="Smile Before Treatment"
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* "Before" Label */}
              <div className="absolute top-4 left-4 bg-dark/80 text-white text-[10px] px-3 py-1.5 rounded-none font-bold uppercase tracking-widest z-20 border border-white/20">
                Before
              </div>

              {/* AFTER IMAGE (Clipped by slider width) */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img
                  src={activeCase.afterImage}
                  alt="Smile After Treatment"
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* "After" Label */}
              <div className="absolute top-4 right-4 bg-primary/95 text-white text-[10px] px-3 py-1.5 rounded-none font-bold uppercase tracking-widest z-20 border border-white/20">
                After
              </div>

              {/* Vertical slider line divider */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-30"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Central handle button */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-primary border-2 border-white text-white rounded-none flex items-center justify-center shadow-lg z-40 transition-transform active:scale-95">
                  <ChevronLeft size={14} className="-mr-1.5" />
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
