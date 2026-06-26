import React, { useState, useEffect } from "react";
import { SERVICES, DOCTORS } from "../data";
import { Appointment, EmailLog } from "../types";
import { Calendar, Clock, Sparkles, CheckCircle, Mail, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { saveAppointmentToSupabase } from "../supabaseClient";

interface AppointmentFormProps {
  prefilledTreatment: string;
  prefilledDoctor: string;
  onClearPrefills: () => void;
  onBookingSuccess: () => void;
}

export default function AppointmentForm({
  prefilledTreatment,
  prefilledDoctor,
  onClearPrefills,
  onBookingSuccess,
}: AppointmentFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    preferredDate: "",
    preferredTime: "",
    treatmentNeeded: "",
    doctorNeeded: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [supabaseSyncStatus, setSupabaseSyncStatus] = useState<"pending" | "success" | "error">("pending");
  const [supabaseError, setSupabaseError] = useState("");
  const [lastBookedEmail, setLastBookedEmail] = useState("");

  // Apply prefilled variables if they exist
  useEffect(() => {
    if (prefilledTreatment) {
      setFormData((prev) => ({ ...prev, treatmentNeeded: prefilledTreatment }));
    }
  }, [prefilledTreatment]);

  useEffect(() => {
    if (prefilledDoctor) {
      setFormData((prev) => ({ ...prev, doctorNeeded: prefilledDoctor }));
    }
  }, [prefilledDoctor]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Validate inputs
    if (!formData.fullName || !formData.phone || !formData.email || !formData.preferredDate || !formData.preferredTime) {
      setErrorMsg("Please fill out all required fields marked with *");
      return;
    }

    setIsSubmitting(true);
    setSupabaseSyncStatus("pending");
    setSupabaseError("");

    try {
      const appointmentId = "APT-" + Math.floor(Math.random() * 100000);
      const bookedEmail = formData.email;
      setLastBookedEmail(bookedEmail);
      
      const newAppointment: Appointment = {
        id: appointmentId,
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        treatmentNeeded: formData.treatmentNeeded || "General Consultation",
        status: "Confirmed", // Auto-confirmed for ease of use in UI
        message: formData.message,
        createdAt: new Date().toISOString(),
      };

      // 1. Save to Supabase Backend
      const supRes = await saveAppointmentToSupabase(newAppointment);
      if (supRes.success) {
        setSupabaseSyncStatus("success");
      } else {
        setSupabaseSyncStatus("error");
        setSupabaseError(supRes.error || "Table 'appointments' not found or RLS policy block.");
      }

      // 2. Write to local storage as local fallback/cache
      const currentAppointmentsStr = localStorage.getItem("wellcare_appointments");
      const currentAppointments: Appointment[] = currentAppointmentsStr ? JSON.parse(currentAppointmentsStr) : [];
      currentAppointments.unshift(newAppointment);
      localStorage.setItem("wellcare_appointments", JSON.stringify(currentAppointments));

      // 3. Create Email Log
      const emailLogId = "EML-" + Math.floor(Math.random() * 100000);
      const emailLog: EmailLog = {
        id: emailLogId,
        recipient: formData.email,
        subject: "Appointment Confirmed - Well Care Dental Clinic",
        body: `Dear ${formData.fullName},\n\nYour dental appointment at Well Care Dental Clinic is CONFIRMED!\n\nDetails:\n- Date: ${formData.preferredDate}\n- Time: ${formData.preferredTime}\n- Treatment: ${formData.treatmentNeeded || "General Consultation"}\n- Clinic Address: 123 Main Road, City Name\n- Contact: +91 98765 43210\n\nIf you need to reschedule, feel free to call or WhatsApp us.\n\nWarm regards,\nWell Care Dental Clinic Support`,
        sentAt: new Date().toISOString(),
      };

      // Save email log
      const currentEmailLogsStr = localStorage.getItem("wellcare_emaillogs");
      const currentEmailLogs: EmailLog[] = currentEmailLogsStr ? JSON.parse(currentEmailLogsStr) : [];
      currentEmailLogs.unshift(emailLog);
      localStorage.setItem("wellcare_emaillogs", JSON.stringify(currentEmailLogs));

      // Reset Form
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        preferredDate: "",
        preferredTime: "",
        treatmentNeeded: "",
        doctorNeeded: "",
        message: "",
      });

      setIsSubmitting(false);
      setSuccessMsg(true);
      onClearPrefills();
      onBookingSuccess();

      // Close success screen after some time
      setTimeout(() => {
        setSuccessMsg(false);
      }, 10000);

    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMsg("Failed to store appointment. Please try again.");
    }
  };


  // Prevent dates in the past
  const getTodayString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <section id="appointment" className="py-24 bg-white relative overflow-hidden border-b border-border">
      {/* Decorative vertical rules to structure background */}
      <div className="absolute inset-y-0 right-1/4 w-px bg-slate-100 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Form Left Side */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-extrabold text-primary uppercase tracking-widest block mb-2 bg-accent px-3 py-1.5 border border-primary/15 w-max">
              APPOINTMENT BOOKING
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-dark tracking-tight leading-tight uppercase">
              Book Your Appointment Today
            </h2>
            <p className="text-muted text-sm sm:text-base leading-relaxed font-sans">
              Schedule your visit with our experienced dental team and take the first step toward a healthier smile.
            </p>

            <div className="space-y-4 pt-6 border-t-2 border-border">
              <div className="flex gap-4 items-start text-dark">
                <div className="p-3 bg-accent border border-primary/20 rounded-none text-primary flex-shrink-0">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <h4 className="font-extrabold text-xs sm:text-sm text-dark uppercase tracking-wide">Instant Automated Receipt</h4>
                  <p className="text-xs text-muted mt-1 leading-relaxed">Receive a confirmation email and SMS dispatch logs instantly.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start text-dark">
                <div className="p-3 bg-accent border border-primary/20 rounded-none text-primary flex-shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <h4 className="font-extrabold text-xs sm:text-sm text-dark uppercase tracking-wide">Flexible Direct Rescheduling</h4>
                  <p className="text-xs text-muted mt-1 leading-relaxed">Reschedule any appointment 24 hours prior via a single WhatsApp text.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card Right Side */}
          <div className="lg:col-span-7">
            <div className="bg-white border-2 border-border p-6 sm:p-10 rounded-none shadow-sm relative overflow-hidden">
              <AnimatePresence mode="wait">
                {successMsg ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="text-center py-12 flex flex-col items-center justify-center space-y-4"
                  >
                    <div className="w-16 h-16 bg-accent border-2 border-secondary text-primary rounded-none flex items-center justify-center shadow-sm">
                      <CheckCircle size={32} />
                    </div>
                    
                    <h3 className="text-xl sm:text-2xl font-display font-black text-dark uppercase tracking-wide">
                      Appointment Received!
                    </h3>
                    
                    <p className="text-muted text-sm max-w-md leading-relaxed font-sans">
                      Your booking has been registered in our clinic records. We have triggered an automatic email confirmation dispatch to your mailbox.
                    </p>

                    <div className="p-5 bg-slate-50 rounded-none border-2 border-border text-left text-xs max-w-sm w-full space-y-2 shadow-sm">
                      <span className="font-black text-primary uppercase text-[9px] tracking-wider block mb-2 border-b border-border pb-1">Dispatched Notification Log</span>
                      <p className="text-dark"><span className="font-bold text-muted uppercase text-[9px]">Recipient:</span> {lastBookedEmail || "Your Email"}</p>
                      <p className="text-dark"><span className="font-bold text-muted uppercase text-[9px]">Subject:</span> Appointment Confirmed - Well Care Dental</p>
                      
                      <div className="border-t border-border pt-2 mt-2 space-y-1">
                        <span className="font-black text-[9px] tracking-wider block uppercase mb-1">Backend Sync Status</span>
                        {supabaseSyncStatus === "success" ? (
                          <p className="text-emerald-600 font-bold uppercase text-[10px] flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
                            Synced to Supabase
                          </p>
                        ) : supabaseSyncStatus === "error" ? (
                          <div className="space-y-1">
                            <p className="text-rose-600 font-bold uppercase text-[10px] flex items-start gap-1">
                              <span className="w-2 h-2 rounded-full bg-rose-500 inline-block mt-1 flex-shrink-0" />
                              Sync Offline: Database Setup Required
                            </p>
                            <p className="text-[9px] text-slate-500 font-medium leading-tight">
                              Please initialize table in your Supabase dashboard using the SQL schema in Staff Portal.
                            </p>
                          </div>
                        ) : (
                          <p className="text-amber-600 font-bold uppercase text-[10px] flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-amber-500 inline-block animate-bounce" />
                            Syncing to Supabase...
                          </p>
                        )}
                      </div>

                      <p className="text-muted italic mt-2 text-[10px]">You can inspect full email copies inside the "Staff Portal" at the top right.</p>
                    </div>

                    <button
                      onClick={() => setSuccessMsg(false)}
                      className="text-primary font-bold uppercase tracking-wider text-xs hover:underline pt-4"
                    >
                      Book another appointment
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    
                    {/* Error Box */}
                    {errorMsg && (
                      <div className="p-4 bg-rose-50 text-rose-800 rounded-none flex items-center gap-2 text-xs font-bold uppercase tracking-wide border-2 border-rose-200">
                        <AlertCircle size={16} className="text-rose-600" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div>
                        <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Full Name *</label>
                        <input
                          type="text"
                          name="fullName"
                          required
                          placeholder="Your full name"
                          value={formData.fullName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold uppercase tracking-wide focus:outline-none focus:border-primary transition-all"
                        />
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Phone Number *</label>
                        <input
                          type="text"
                          name="phone"
                          required
                          placeholder="E.g. +91 9876543210"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold uppercase tracking-wide focus:outline-none focus:border-primary transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-1 gap-4">
                      {/* Email Address */}
                      <div>
                        <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="E.g. info@domain.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold focus:outline-none focus:border-primary transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Date */}
                      <div>
                        <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Preferred Date *</label>
                        <div className="relative">
                          <input
                            type="date"
                            name="preferredDate"
                            required
                            min={getTodayString()}
                            value={formData.preferredDate}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold focus:outline-none focus:border-primary transition-all"
                          />
                        </div>
                      </div>

                      {/* Time Slot */}
                      <div>
                        <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Preferred Time *</label>
                        <select
                          name="preferredTime"
                          required
                          value={formData.preferredTime}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold uppercase tracking-wide focus:outline-none focus:border-primary transition-all cursor-pointer"
                        >
                          <option value="">Select a time slot</option>
                          <option value="9:00 AM - 10:00 AM">9:00 AM - 10:00 AM</option>
                          <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                          <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                          <option value="12:00 PM - 1:00 PM">12:00 PM - 1:00 PM</option>
                          <option value="4:00 PM - 5:00 PM">4:00 PM - 5:00 PM</option>
                          <option value="5:00 PM - 6:00 PM">5:00 PM - 6:00 PM</option>
                          <option value="6:00 PM - 7:00 PM">6:00 PM - 7:00 PM</option>
                          <option value="7:00 PM - 8:00 PM">7:00 PM - 8:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Treatment Type */}
                      <div>
                        <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Treatment Needed</label>
                        <select
                          name="treatmentNeeded"
                          value={formData.treatmentNeeded}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold focus:outline-none focus:border-primary transition-all cursor-pointer"
                        >
                          <option value="">Select general consultation</option>
                          {SERVICES.map((srv) => (
                            <option key={srv.id} value={srv.title}>
                              {srv.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Select Preferred Clinician */}
                      <div>
                        <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Preferred Dentist</label>
                        <select
                          name="doctorNeeded"
                          value={formData.doctorNeeded}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold focus:outline-none focus:border-primary transition-all cursor-pointer"
                        >
                          <option value="">Any available specialist</option>
                          {DOCTORS.map((doc) => (
                            <option key={doc.name} value={doc.name}>
                              {doc.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div>
                      <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Message / Symptoms</label>
                      <textarea
                        name="message"
                        rows={3}
                        placeholder="Explain your problem briefly..."
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold focus:outline-none focus:border-primary transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/95 text-white font-extrabold py-4 rounded-none text-xs uppercase tracking-widest transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-none animate-spin" />
                          <span>Booking in progress...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={14} />
                          <span>Book Appointment</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
