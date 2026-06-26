import { useState, useEffect } from "react";
import { Appointment, ContactMessage, EmailLog } from "../types";
import { X, Calendar, MessageSquare, Mail, AlertCircle, Trash2, KeyRound, Database, Check, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { fetchAppointmentsFromSupabase, deleteAppointmentFromSupabase, clearAllAppointmentsFromSupabase } from "../supabaseClient";

interface DashboardProps {
  isOpen: boolean;
  onClose: () => void;
  refreshTrigger: number;
}

export default function Dashboard({ isOpen, onClose, refreshTrigger }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<"appointments" | "messages" | "emails">("appointments");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [emails, setEmails] = useState<EmailLog[]>([]);
  const [supabaseLoading, setSupabaseLoading] = useState(false);
  const [supabaseStatus, setSupabaseStatus] = useState<"connected" | "error">("connected");
  const [supabaseStatusMsg, setSupabaseStatusMsg] = useState("");

  // Load from Local Storage and Supabase
  const loadData = async () => {
    setSupabaseLoading(true);
    try {
      const res = await fetchAppointmentsFromSupabase();
      if (res.appointments !== null) {
        setAppointments(res.appointments);
        setSupabaseStatus("connected");
        setSupabaseStatusMsg("");
      } else {
        setSupabaseStatus("error");
        setSupabaseStatusMsg(res.error || "Could not read from database table.");
        
        // Fallback to local storage if database table isn't created yet
        const apps = localStorage.getItem("wellcare_appointments");
        setAppointments(apps ? JSON.parse(apps) : []);
      }
    } catch (err: any) {
      setSupabaseStatus("error");
      setSupabaseStatusMsg(err?.message || "Unknown fetching error");
      const apps = localStorage.getItem("wellcare_appointments");
      setAppointments(apps ? JSON.parse(apps) : []);
    } finally {
      setSupabaseLoading(false);
    }

    try {
      const msgs = localStorage.getItem("wellcare_messages");
      setMessages(msgs ? JSON.parse(msgs) : []);

      const emls = localStorage.getItem("wellcare_emaillogs");
      setEmails(emls ? JSON.parse(emls) : []);
    } catch (err) {
      console.error("Error loading localStorage data", err);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen, refreshTrigger]);

  const handleClearAll = async () => {
    if (confirm("Are you sure you want to purge all clinician simulation logs? This resets local and Supabase database records.")) {
      try {
        await clearAllAppointmentsFromSupabase();
      } catch (err) {
        console.warn("Could not purge Supabase records:", err);
      }
      localStorage.removeItem("wellcare_appointments");
      localStorage.removeItem("wellcare_messages");
      localStorage.removeItem("wellcare_emaillogs");
      loadData();
    }
  };

  const handleClearItem = async (id: string, type: "appointments" | "messages" | "emails") => {
    try {
      if (type === "appointments") {
        try {
          await deleteAppointmentFromSupabase(id);
        } catch (err) {
          console.warn("Could not delete from Supabase:", err);
        }
        const filtered = appointments.filter((app) => app.id !== id);
        localStorage.setItem("wellcare_appointments", JSON.stringify(filtered));
      } else if (type === "messages") {
        const filtered = messages.filter((msg) => msg.id !== id);
        localStorage.setItem("wellcare_messages", JSON.stringify(filtered));
      } else if (type === "emails") {
        const filtered = emails.filter((eml) => eml.id !== id);
        localStorage.setItem("wellcare_emaillogs", JSON.stringify(filtered));
      }
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-md">
      {/* Click outside to close */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Main Drawer Panel */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
        className="relative w-full max-w-2xl h-full bg-white shadow-2xl flex flex-col z-10 border-l border-slate-100"
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-slate-100 bg-sky-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-md">
              <KeyRound size={22} />
            </div>
            <div>
              <h2 className="text-xl font-display font-bold text-slate-900">Clinician & Staff Portal</h2>
              <p className="text-xs text-slate-500">Live Supabase database logs & notification tracking</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadData}
              className={`p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors ${supabaseLoading ? "animate-spin" : ""}`}
              title="Refresh database records"
              disabled={supabaseLoading}
            >
              <RefreshCw size={18} />
            </button>
            <button
              onClick={handleClearAll}
              className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
              title="Purge database logs"
            >
              <Database size={18} />
            </button>
            <button
              onClick={onClose}
              className="p-2.5 text-slate-400 hover:text-slate-700 bg-white shadow-sm border border-slate-100 rounded-xl transition-all"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-100 bg-slate-50/80 px-4 pt-2">
          <button
            onClick={() => setActiveTab("appointments")}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all ${
              activeTab === "appointments"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Calendar size={16} />
            <span>Bookings ({appointments.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("messages")}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all ${
              activeTab === "messages"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <MessageSquare size={16} />
            <span>Messages ({messages.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("emails")}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-all ${
              activeTab === "emails"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Mail size={16} />
            <span>Email Logs ({emails.length})</span>
          </button>
        </div>

        {/* Content Container */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          
          {/* APPOINTMENTS LOGS */}
          {activeTab === "appointments" && (
            <div className="space-y-4">
              
              {/* Supabase Connection Status and SQL setup guide */}
              <div className="p-4 bg-slate-50 border-2 border-border rounded-none space-y-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-black text-dark uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                    <Database size={13} className="text-primary" />
                    Supabase Project Connection
                  </span>
                  {supabaseStatus === "connected" ? (
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-100/80 border border-emerald-300 px-2 py-0.5">
                      LIVE ACTIVE
                    </span>
                  ) : (
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-700 bg-amber-100/80 border border-amber-300 px-2 py-0.5">
                      TABLE SETUP NEEDED
                    </span>
                  )}
                </div>
                
                {supabaseStatus === "connected" ? (
                  <p className="text-muted text-[11px] leading-relaxed font-sans">
                    Appointments are being read and stored directly into your live Supabase project (Project ID: <code className="bg-slate-200/80 px-1 py-0.5 rounded text-dark font-mono font-bold">ktlmtepmtgtpzaerhnqj</code>). If you don't see your submissions, make sure the SQL table schema below has been executed in your SQL editor.
                  </p>
                ) : (
                  <div className="space-y-1.5 text-[11px] leading-relaxed font-sans">
                    <p className="text-rose-600 font-bold">
                      Could not fetch from 'appointments' table in Supabase.
                    </p>
                    <p className="text-muted">
                      Please copy the SQL script below and run it inside the <strong>SQL Editor</strong> in your Supabase dashboard to create the table and grant public access.
                    </p>
                  </div>
                )}

                {/* Collapsible / Copyable SQL Block */}
                <div className="space-y-1 bg-slate-900 text-slate-100 p-3 rounded-none overflow-x-auto text-[10px] font-mono leading-normal max-h-40 border border-slate-800 shadow-inner">
                  <div className="flex justify-between items-center text-slate-400 mb-2 border-b border-slate-800 pb-1 text-[9px] uppercase font-black tracking-wider">
                    <span>SQL Query Setup Script</span>
                    <span className="text-slate-500 font-sans font-bold">SELECT ALL TO COPY</span>
                  </div>
                  <pre className="select-all whitespace-pre font-mono leading-relaxed">
{`-- 1. Create appointments table (Exactly matching your columns)
CREATE TABLE IF NOT EXISTS appointments (
  id TEXT PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  treatment TEXT,
  message TEXT
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- 3. Setup global access policies for preview
CREATE POLICY "Allow public read" ON appointments FOR SELECT TO public USING (true);
CREATE POLICY "Allow public insert" ON appointments FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow public delete" ON appointments FOR DELETE TO public USING (true);`}
                  </pre>
                </div>
              </div>

              {appointments.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-100">
                  <AlertCircle size={32} className="text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm font-semibold">No appointments booked yet.</p>
                  <p className="text-slate-400 text-xs mt-1">Submit the appointment form to see it live here!</p>
                </div>
              ) : (
                appointments.map((app) => (
                  <div
                    key={app.id}
                    className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm relative group hover:border-blue-100 transition-all"
                  >
                    <button
                      onClick={() => handleClearItem(app.id, "appointments")}
                      className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete record"
                    >
                      <Trash2 size={14} />
                    </button>

                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs bg-blue-50 text-blue-700 font-bold px-2.5 py-1 rounded-full">
                        {app.id}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <Check size={12} /> {app.status}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-base">{app.fullName}</h4>
                    
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-600 mt-3 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                      <p><span className="font-semibold text-slate-400">Phone:</span> {app.phone}</p>
                      <p><span className="font-semibold text-slate-400">Email:</span> {app.email}</p>
                      <p><span className="font-semibold text-slate-400">Date:</span> {app.preferredDate}</p>
                      <p><span className="font-semibold text-slate-400">Time:</span> {app.preferredTime}</p>
                      <p className="col-span-2">
                        <span className="font-semibold text-slate-400">Treatment:</span> {app.treatmentNeeded}
                      </p>
                    </div>

                    {app.message && (
                      <div className="mt-3 text-xs text-slate-500 bg-slate-100/40 p-2.5 rounded-lg border border-slate-100 leading-relaxed italic">
                        "{app.message}"
                      </div>
                    )}
                    
                    <span className="text-[10px] text-slate-400 block mt-3 text-right">
                      Logged: {new Date(app.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

          {/* INBOX MESSAGES */}
          {activeTab === "messages" && (
            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-100">
                  <AlertCircle size={32} className="text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm font-semibold">No inquiries in your inbox.</p>
                  <p className="text-slate-400 text-xs mt-1">Submit the contact feedback form to trigger inbox entries.</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm relative group hover:border-sky-100 transition-all"
                  >
                    <button
                      onClick={() => handleClearItem(msg.id, "messages")}
                      className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete inquiry"
                    >
                      <Trash2 size={14} />
                    </button>

                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{msg.id}</span>
                      <span className="text-[10px] text-slate-400">{new Date(msg.createdAt).toLocaleDateString()}</span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm sm:text-base mb-1">
                      Subject: {msg.subject}
                    </h4>
                    
                    <p className="text-xs text-slate-500">
                      From: <span className="font-semibold text-slate-700">{msg.fullName}</span> ({msg.email})
                    </p>

                    <div className="mt-4 bg-slate-50 border border-slate-100 p-3.5 rounded-xl text-xs text-slate-700 whitespace-pre-wrap leading-relaxed italic">
                      "{msg.message}"
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* EMAIL DISPATCH LOGS */}
          {activeTab === "emails" && (
            <div className="space-y-4">
              {emails.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-100">
                  <AlertCircle size={32} className="text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm font-semibold">No outbound emails dispatched.</p>
                  <p className="text-slate-400 text-xs mt-1">Outbound notification logs are recorded when you book or send messages.</p>
                </div>
              ) : (
                emails.map((eml) => (
                  <div
                    key={eml.id}
                    className="p-5 bg-slate-900 text-slate-100 rounded-2xl font-mono text-xs border border-slate-800 shadow-xl relative group"
                  >
                    <button
                      onClick={() => handleClearItem(eml.id, "emails")}
                      className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-rose-600 hover:bg-slate-800 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete log"
                    >
                      <Trash2 size={14} />
                    </button>

                    <div className="text-green-400 border-b border-slate-800 pb-2 mb-3 font-semibold flex items-center justify-between">
                      <span>OUTBOUND SMTP ENGINE: DISPATCHED</span>
                      <span className="text-[10px] text-slate-500">{eml.id}</span>
                    </div>

                    <div className="space-y-1.5 text-slate-300">
                      <p><span className="text-blue-400 font-bold">RECIPIENT:</span> {eml.recipient}</p>
                      <p><span className="text-blue-400 font-bold">SUBJECT:</span> {eml.subject}</p>
                      <p><span className="text-blue-400 font-bold font-semibold uppercase block mt-3 mb-1">EMAIL BODY:</span></p>
                      <div className="bg-slate-950 p-3 rounded border border-slate-800 whitespace-pre-wrap text-slate-400 leading-relaxed text-[11px]">
                        {eml.body}
                      </div>
                    </div>
                    
                    <span className="text-[10px] text-slate-500 block mt-3 text-right">
                      Timestamp: {new Date(eml.sentAt).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 text-center text-xs text-slate-400 font-medium">
          Well Care Clinic Administration Management Suite • Client-Side Live DB
        </div>
      </motion.div>
    </div>
  );
}
