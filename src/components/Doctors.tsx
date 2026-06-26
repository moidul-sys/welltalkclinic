import { DOCTORS } from "../data";
import { Award, Calendar, CheckSquare, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface DoctorsProps {
  onBookDoctor: (doctorName: string) => void;
}

export default function Doctors({ onBookDoctor }: DoctorsProps) {
  return (
    <section id="doctors" className="py-24 bg-slate-50 border-t-2 border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-primary uppercase tracking-widest block mb-3 bg-accent border border-primary/15 px-3 py-1.5 w-max mx-auto">
            EXPERT CLINICIANS
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-dark tracking-tight mb-4 uppercase leading-tight">
            Meet Our Doctors
          </h2>
          <p className="text-muted text-sm sm:text-base">
            Our highly specialized clinical team combines deep expertise, academic credentials, and gentle dental methods to care for your family.
          </p>
        </div>

        {/* Doctor Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {DOCTORS.map((doc, idx) => (
            <motion.div
              key={doc.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -4 }}
              className="bg-white border-2 border-border hover:border-primary p-6 rounded-none shadow-sm hover:shadow-md transition-all duration-150 flex flex-col md:flex-row gap-6 relative overflow-hidden group"
            >
              {/* Doctor Portrait image */}
              <div className="w-full md:w-44 h-48 md:h-full aspect-square rounded-none overflow-hidden border-2 border-border flex-shrink-0 relative">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300 object-center"
                  referrerPolicy="no-referrer"
                />
                
                {/* Years Exp badge */}
                <div className="absolute bottom-3 left-3 bg-primary text-white text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-none flex items-center gap-1 shadow-sm border border-white/20">
                  <Award size={10} />
                  <span>{doc.experience}</span>
                </div>
              </div>

              {/* Doctor Details */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <h3 className="font-display font-extrabold text-dark text-lg sm:text-xl leading-snug group-hover:text-primary transition-colors uppercase tracking-wide">
                        {doc.name}
                      </h3>
                      <p className="text-secondary text-xs font-bold uppercase tracking-wider block mt-0.5">{doc.role}</p>
                    </div>
                    <span className="text-[10px] bg-accent border border-primary/25 font-black px-2.5 py-1 rounded-none text-primary uppercase tracking-wider flex-shrink-0">
                      {doc.qualification}
                    </span>
                  </div>

                  <p className="text-muted text-xs sm:text-sm mt-3 leading-relaxed mb-4 font-sans">
                    {doc.bio}
                  </p>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t-2 border-slate-100 text-dark text-xs font-bold uppercase tracking-wide mb-5">
                    <div>
                      <span className="text-muted block text-[9px] uppercase font-black mb-0.5 tracking-wider">Specialization</span>
                      <span className="text-primary font-bold">{doc.specialization}</span>
                    </div>
                    <div>
                      <span className="text-muted block text-[9px] uppercase font-black mb-0.5 tracking-wider">Clinic Schedule</span>
                      <span className="text-dark font-bold">{doc.days} ({doc.hours})</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onBookDoctor(doc.name)}
                  className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-3 rounded-none text-xs uppercase tracking-widest transition-all shadow-sm flex items-center justify-center gap-1.5 mt-auto"
                >
                  <Calendar size={12} />
                  <span>Request Appointment</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
