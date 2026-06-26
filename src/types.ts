export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // lucide icon name
  category: "General" | "Cosmetic" | "Restorative" | "Surgical";
  details: string[];
}

export interface Doctor {
  name: string;
  role: string;
  qualification: string;
  experience: string;
  specialization: string;
  image: string;
  bio: string;
  days: string;
  hours: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  treatment: string;
  text: string;
  date: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Appointment {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  treatmentNeeded: string;
  message: string;
  status: "Pending" | "Confirmed" | "Cancelled";
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Clinic" | "Equipment" | "Treatments";
  image: string;
}

export interface BeforeAfterCase {
  id: string;
  treatment: string;
  description: string;
  beforeImage: string;
  afterImage: string;
}

export interface EmailLog {
  id: string;
  recipient: string;
  subject: string;
  body: string;
  sentAt: string;
}
