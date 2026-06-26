import { CLINIC_INFO } from "../data";
import { MessageSquare, Phone } from "lucide-react";
import { motion } from "motion/react";

export default function FloatingActions() {
  const encodedWhatsappText = encodeURIComponent(
    "Hi Well Care Dental! I would like to book an appointment. Please assist me with available slots."
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5 items-end">
      
      {/* Call Now Button (Visible primarily on mobile for immediate calling, but elegant on desktop too) */}
      <motion.a
        href={`tel:${CLINIC_INFO.phone}`}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white p-3.5 sm:px-4 sm:py-3.5 rounded-full sm:rounded-2xl shadow-xl border-2 border-white hover:border-blue-100 transition-colors cursor-pointer group"
        title="Call Well Care Dental Clinic"
      >
        <Phone size={20} className="group-hover:animate-bounce flex-shrink-0" />
        <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Call Clinic</span>
      </motion.a>

      {/* WhatsApp Chat Trigger */}
      <motion.a
        href={`https://wa.me/${CLINIC_INFO.whatsapp.replace(/\+/g, "").replace(/\s/g, "")}?text=${encodedWhatsappText}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 sm:px-4 sm:py-3.5 rounded-full sm:rounded-2xl shadow-xl border-2 border-white hover:border-emerald-100 transition-colors cursor-pointer group relative"
        title="Chat on WhatsApp"
      >
        {/* Pulsing indicator ring */}
        <span className="absolute inset-0 rounded-full sm:rounded-2xl border-2 border-emerald-500 animate-ping opacity-30 pointer-events-none" />

        <MessageSquare size={20} className="group-hover:rotate-12 transition-transform flex-shrink-0" />
        <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Chat on WhatsApp</span>
      </motion.a>

    </div>
  );
}
