import { createClient } from "@supabase/supabase-js";
import { Appointment } from "./types";

let supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL;
if (!supabaseUrl || typeof supabaseUrl !== "string" || !supabaseUrl.startsWith("http")) {
  supabaseUrl = "https://ktlmtepmtgtpzaerhnqj.supabase.co";
}

let supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY;
if (!supabaseAnonKey || typeof supabaseAnonKey !== "string" || supabaseAnonKey === "undefined" || supabaseAnonKey.trim() === "") {
  supabaseAnonKey = "sb_publishable_JEHugSvx8miErRJd25w1ZA_lyYqGBOl";
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// SQL Schema for users to run in their Supabase SQL Editor:
/*
-- Create appointments table (Exactly matching your columns)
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

-- Enable Row Level Security (RLS)
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Allow public read access (for previewing appointments)
CREATE POLICY "Allow public read" ON appointments
  FOR SELECT TO public USING (true);

-- Allow public insert access (for booking appointments)
CREATE POLICY "Allow public insert" ON appointments
  FOR INSERT TO public WITH CHECK (true);

-- Allow public delete access (for purging logs)
CREATE POLICY "Allow public delete" ON appointments
  FOR DELETE TO public USING (true);
*/

export function mapSupabaseRow(row: any): Appointment {
  return {
    id: row.id || "",
    fullName: row.full_name || row.fullName || "",
    phone: row.phone || "",
    email: row.email || "",
    preferredDate: row.date || row.preferredDate || "",
    preferredTime: row.time || row.preferredTime || "",
    treatmentNeeded: row.treatment || row.treatmentNeeded || "General Consultation",
    message: row.message || "",
    status: row.status || "Confirmed",
    createdAt: row.created_at || row.createdAt || new Date().toISOString(),
  };
}

export async function saveAppointmentToSupabase(appointment: Appointment): Promise<{ success: boolean; error?: string }> {
  try {
    // Strategy 1: Strict User-Requested schema (no 'status' column - exact match to user prompt)
    const { error: strictError } = await supabase
      .from("appointments")
      .insert([
        {
          id: appointment.id,
          created_at: appointment.createdAt,
          full_name: appointment.fullName,
          phone: appointment.phone,
          email: appointment.email,
          date: appointment.preferredDate,
          time: appointment.preferredTime,
          treatment: appointment.treatmentNeeded,
          message: appointment.message,
        },
      ]);

    if (!strictError) {
      return { success: true };
    }

    console.warn("Strict user columns insert failed, trying snake_case with status column...", strictError.message);

    // Strategy 2: snake_case with status column
    const { error: snakeError } = await supabase
      .from("appointments")
      .insert([
        {
          id: appointment.id,
          created_at: appointment.createdAt,
          full_name: appointment.fullName,
          phone: appointment.phone,
          email: appointment.email,
          date: appointment.preferredDate,
          time: appointment.preferredTime,
          treatment: appointment.treatmentNeeded,
          message: appointment.message,
          status: appointment.status
        },
      ]);

    if (!snakeError) {
      return { success: true };
    }

    console.warn("Snake-case with status column insert failed, trying camelCase fallback...", snakeError.message);

    // Strategy 3: camelCase fallback
    const { error: camelError } = await supabase
      .from("appointments")
      .insert([
        {
          id: appointment.id,
          fullName: appointment.fullName,
          phone: appointment.phone,
          email: appointment.email,
          preferredDate: appointment.preferredDate,
          preferredTime: appointment.preferredTime,
          treatmentNeeded: appointment.treatmentNeeded,
          message: appointment.message,
          status: appointment.status,
          createdAt: appointment.createdAt,
        },
      ]);

    if (camelError) {
      console.error("All insert strategies failed:", camelError.message);
      return { success: false, error: `${strictError.message} (Fallback 1: ${snakeError.message}, Fallback 2: ${camelError.message})` };
    }
    return { success: true };
  } catch (err: any) {
    console.error("Failed to connect to Supabase:", err);
    return { success: false, error: err?.message || "Unknown connection error" };
  }
}

export async function fetchAppointmentsFromSupabase(): Promise<{ appointments: Appointment[] | null; error?: string }> {
  try {
    const { data, error } = await supabase
      .from("appointments")
      .select("*");

    if (error) {
      console.warn("Supabase fetch error:", error.message);
      return { appointments: null, error: error.message };
    }

    // Map fields dynamically to handle both snake_case and camelCase
    const mapped = (data || []).map(mapSupabaseRow);

    // Sort by createdAt descending
    mapped.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return { appointments: mapped };
  } catch (err: any) {
    console.error("Failed to fetch from Supabase:", err);
    return { appointments: null, error: err?.message || "Unknown connection error" };
  }
}

export async function deleteAppointmentFromSupabase(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase
      .from("appointments")
      .delete()
      .eq("id", id);

    if (error) {
      console.warn("Supabase delete error:", error.message);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    console.error("Failed to delete from Supabase:", err);
    return { success: false, error: err?.message || "Unknown connection error" };
  }
}

export async function clearAllAppointmentsFromSupabase(): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase
      .from("appointments")
      .delete()
      .neq("id", ""); // Delete all rows where id is not empty

    if (error) {
      console.warn("Supabase purge error:", error.message);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    console.error("Failed to purge from Supabase:", err);
    return { success: false, error: err?.message || "Unknown connection error" };
  }
}
