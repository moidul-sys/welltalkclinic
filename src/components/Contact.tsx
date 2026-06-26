import React, { useState } from "react";
import { CLINIC_INFO } from "../data";
import { ContactMessage, EmailLog } from "../types";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactProps {
  onContactSuccess: () => void;
}

export default function Contact({ onContactSuccess }: ContactProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.fullName || !formData.email || !formData.message) {
      setErrorMsg("Please fill out all required fields marked with *");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      try {
        const msgId = "MSG-" + Math.floor(Math.random() * 100000);
        const newMessage: ContactMessage = {
          id: msgId,
          fullName: formData.fullName,
          email: formData.email,
          subject: formData.subject || "General Inquiry",
          message: formData.message,
          createdAt: new Date().toISOString(),
        };

        // Write to local storage messages list
        const currentMsgsStr = localStorage.getItem("wellcare_messages");
        const currentMsgs: ContactMessage[] = currentMsgsStr ? JSON.parse(currentMsgsStr) : [];
        currentMsgs.unshift(newMessage);
        localStorage.setItem("wellcare_messages", JSON.stringify(currentMsgs));

        // Create Email Log
        const emailLogId = "EML-" + Math.floor(Math.random() * 100000);
        const emailLog: EmailLog = {
          id: emailLogId,
          recipient: CLINIC_INFO.email,
          subject: `New Contact Submission: ${formData.subject || "General Inquiry"}`,
          body: `Admin Notification:\n\nYou have received a new contact submission from your website.\n\nFrom: ${formData.fullName} (${formData.email})\nSubject: ${formData.subject || "General Inquiry"}\nMessage:\n${formData.message}\n\nTime received: ${new Date().toLocaleString()}`,
          sentAt: new Date().toISOString(),
        };

        // Save email log
        const currentEmailLogsStr = localStorage.getItem("wellcare_emaillogs");
        const currentEmailLogs: EmailLog[] = currentEmailLogsStr ? JSON.parse(currentEmailLogsStr) : [];
        currentEmailLogs.unshift(emailLog);
        localStorage.setItem("wellcare_emaillogs", JSON.stringify(currentEmailLogs));

        // Reset
        setFormData({
          fullName: "",
          email: "",
          subject: "",
          message: "",
        });

        setIsSubmitting(false);
        setSuccess(true);
        onContactSuccess();

        setTimeout(() => {
          setSuccess(false);
        }, 5000);

      } catch (err) {
        setIsSubmitting(false);
        setErrorMsg("Failed to deliver message. Please try again.");
      }
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Structural background details */}
      <div className="absolute inset-y-0 left-1/3 w-px bg-slate-100 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-primary uppercase tracking-widest block mb-3 bg-accent border border-primary/15 px-3 py-1.5 w-max mx-auto">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-dark tracking-tight mb-4 uppercase leading-tight">
            Contact Information
          </h2>
          <p className="text-muted text-sm sm:text-base">
            Have a question or looking to consult our doctors? Reach out to us through our direct contact numbers, email, or interactive feedback form.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Contact Details & Map (Left 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <h3 className="text-xl font-display font-black text-dark uppercase tracking-wide border-b-2 border-border pb-3">
                Clinic Location & Hours
              </h3>
              
              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-accent border border-primary/20 text-primary rounded-none flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-dark">Clinic Address</h4>
                  <p className="text-muted text-xs leading-relaxed mt-1 font-sans">{CLINIC_INFO.address}</p>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-accent border border-primary/20 text-primary rounded-none flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-dark">Phone & WhatsApp</h4>
                  <p className="text-muted text-xs mt-1">
                    <a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-primary font-bold text-dark transition-colors">
                      {CLINIC_INFO.phone}
                    </a>{" "}
                    (Direct Dial / WhatsApp Support)
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-accent border border-primary/20 text-primary rounded-none flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-dark">Email Address</h4>
                  <p className="text-muted text-xs mt-1">
                    <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-primary font-bold text-dark transition-colors">
                      {CLINIC_INFO.email}
                    </a>
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-accent border border-primary/20 text-primary rounded-none flex-shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-dark">Operational Hours</h4>
                  <div className="text-muted text-[11px] mt-1.5 space-y-1 font-sans font-bold">
                    <p className="flex justify-between border-b border-dashed border-slate-200 pb-1"><span className="uppercase text-[9px] text-slate-400">Weekdays:</span> <span>{CLINIC_INFO.workingHours.weekdays}</span></p>
                    <p className="flex justify-between"><span className="uppercase text-[9px] text-slate-400">Sundays:</span> <span>{CLINIC_INFO.workingHours.sunday}</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps Frame */}
            <div className="w-full h-52 sm:h-64 rounded-none overflow-hidden border-2 border-border shadow-sm relative mt-6">
              <iframe
                src={CLINIC_INFO.googleMapsEmbed}
                className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-300"
                allowFullScreen={false}
                loading="lazy"
                title="Well Care Dental Clinic Map Location"
              />
            </div>
          </div>

          {/* Direct Feedback Form (Right 7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white border-2 border-border p-6 sm:p-10 rounded-none shadow-sm flex flex-col justify-between h-full">
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="text-center py-12 flex flex-col items-center justify-center space-y-4 h-full"
                  >
                    <div className="w-16 h-16 bg-accent border-2 border-secondary text-primary rounded-none flex items-center justify-center shadow-sm">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-black text-dark uppercase tracking-wide">
                      Message Delivered!
                    </h3>
                    <p className="text-muted text-xs sm:text-sm max-w-sm leading-relaxed font-sans">
                      Thank you for contacting Well Care. Your submission has been saved, and an email notification has been dispatched to our administration office.
                    </p>
                    <button
                      onClick={() => setSuccess(false)}
                      className="text-primary font-bold uppercase tracking-wider text-xs hover:underline pt-4"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 flex flex-col h-full justify-between">
                    <div className="space-y-4">
                      <h3 className="text-lg font-display font-black text-dark uppercase tracking-wide border-b-2 border-border pb-3">
                        Send a Direct Message
                      </h3>

                      {errorMsg && (
                        <div className="p-4 bg-rose-50 text-rose-800 rounded-none flex items-center gap-2 text-xs font-bold uppercase tracking-wide border-2 border-rose-200">
                          <AlertCircle size={16} className="text-rose-600" />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      <div className="grid sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div>
                          <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Full Name *</label>
                          <input
                            type="text"
                            name="fullName"
                            required
                            placeholder="Your name"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold uppercase tracking-wide focus:outline-none focus:border-primary transition-all"
                          />
                        </div>

                        {/* Email */}
                        <div>
                          <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Email Address *</label>
                          <input
                            type="email"
                            name="email"
                            required
                            placeholder="info@domain.com"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold focus:outline-none focus:border-primary transition-all"
                          />
                        </div>
                      </div>

                      {/* Subject */}
                      <div>
                        <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Subject</label>
                        <input
                          type="text"
                          name="subject"
                          placeholder="How can we help you?"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold focus:outline-none focus:border-primary transition-all"
                        />
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-[10px] font-black text-muted uppercase tracking-wider mb-1.5">Your Message *</label>
                        <textarea
                          name="message"
                          required
                          rows={4}
                          placeholder="Type your question or feedback details here..."
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border-2 border-border rounded-none text-xs font-bold focus:outline-none focus:border-primary transition-all resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/95 text-white font-extrabold py-4 rounded-none text-xs uppercase tracking-widest transition-all disabled:opacity-50 flex items-center justify-center gap-2 mt-6 border-2 border-primary"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-none animate-spin" />
                          <span>Sending message...</span>
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          <span>Send Message</span>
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
