import { Service, Doctor, Testimonial, FAQ, GalleryItem, BeforeAfterCase } from "./types";

export const CLINIC_INFO = {
  name: "Well Care Dental Clinic",
  tagline: "Your Smile, Our Priority",
  shortDesc: "Well Care Dental Clinic provides advanced dental care with modern technology and experienced dentists. We focus on creating healthy, beautiful smiles through personalized treatments in a comfortable and friendly environment.",
  aboutTitle: "Welcome to Well Care Dental Clinic",
  aboutDesc1: "At Well Care Dental Clinic, we are committed to providing high-quality dental care in a comfortable and hygienic environment. Our experienced team offers preventive, cosmetic, restorative, and emergency dental treatments using the latest technology and techniques.",
  aboutDesc2: "We believe every patient deserves a confident smile and personalized attention. Whether you need a routine check-up or a complete smile makeover, we are here to help.",
  address: "123 Main Road, City Name, State, India",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  email: "info@wellcaredental.com",
  workingHours: {
    weekdays: "Monday - Saturday: 9:00 AM - 8:00 PM",
    sunday: "Sunday: 10:00 AM - 2:00 PM"
  },
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!11m2!1s0x390cfd5d347eb1ff%3A0xa64b3ef7b5a864e2!2sMain%20Rd%2C%20India!5m2!1sen!2sin",
  images: {
    hero: "/src/assets/images/clinic_hero_1782389504122.jpg"
  }
};

export const SERVICES: Service[] = [
  {
    id: "general-dentistry",
    title: "General Dentistry",
    description: "Routine check-ups, cleaning, fillings, and preventive care.",
    iconName: "Activity",
    category: "General",
    details: [
      "Comprehensive oral examinations",
      "Professional teeth cleaning & scaling",
      "Tooth-colored composite fillings",
      "Preventive fluoride applications",
      "Dental sealants for children"
    ]
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    description: "Professional whitening treatments for a brighter smile.",
    iconName: "Sparkles",
    category: "Cosmetic",
    details: [
      "In-office laser teeth whitening",
      "Custom take-home whitening trays",
      "Removal of tough coffee & smoke stains",
      "Immediate results in a single session",
      "Safe and enamel-friendly gels"
    ]
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    description: "Permanent replacement for missing teeth.",
    iconName: "ShieldCheck",
    category: "Restorative",
    details: [
      "Single and multiple teeth replacement",
      "Full mouth dental implant reconstruction",
      "Bone grafting and sinus lifts",
      "Durable titanium implant posts",
      "Natural-looking custom crown attachments"
    ]
  },
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    description: "Pain-free root canal procedures using modern techniques.",
    iconName: "HeartPulse",
    category: "Restorative",
    details: [
      "Pain-free microscopic root canal therapy",
      "Single-visit root canal options",
      "Treatment of infected tooth pulp",
      "State-of-the-art rotary instruments",
      "Preservation of your natural teeth"
    ]
  },
  {
    id: "braces-aligners",
    title: "Braces & Aligners",
    description: "Straighten your teeth with traditional braces or clear aligners.",
    iconName: "Layers",
    category: "Cosmetic",
    details: [
      "Clear invisible aligners (Invisalign style)",
      "Traditional metal & ceramic braces",
      "Self-ligating orthodontic systems",
      "Interceptive orthodontics for kids",
      "Customized digital treatment planning"
    ]
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    description: "Smile makeovers, veneers, and aesthetic treatments.",
    iconName: "Smile",
    category: "Cosmetic",
    details: [
      "Custom porcelain veneers & laminates",
      "Composite tooth bonding",
      "Digital smile designing",
      "Gingival recontouring (gum lift)",
      "Complete aesthetic smile makeovers"
    ]
  },
  {
    id: "childrens-dentistry",
    title: "Children's Dentistry",
    description: "Gentle dental care specially designed for kids.",
    iconName: "Baby",
    category: "General",
    details: [
      "Pediatric preventative counseling",
      "Fun & fear-free environment",
      "Cavity prevention & treatment",
      "Space maintainers for early tooth loss",
      "Habit-breaking dental appliances"
    ]
  },
  {
    id: "tooth-extraction",
    title: "Tooth Extraction",
    description: "Safe and comfortable tooth removal procedures.",
    iconName: "Scissors",
    category: "Surgical",
    details: [
      "Painless wisdom tooth extractions",
      "Surgical and simple extractions",
      "Post-extraction socket preservation",
      "Sedation options for anxious patients",
      "Detailed post-care guides & support"
    ]
  },
  {
    id: "gum-treatment",
    title: "Gum Treatment",
    description: "Advanced treatment for gum disease and oral health.",
    iconName: "FileHeart",
    category: "General",
    details: [
      "Deep scaling and root planing",
      "Treatment for bleeding & swollen gums",
      "Flap surgery and gum bone grafting",
      "Bad breath (halitosis) management",
      "Periodontal maintenance programs"
    ]
  },
  {
    id: "crowns-bridges",
    title: "Dental Crowns & Bridges",
    description: "Restore damaged or missing teeth with durable solutions.",
    iconName: "Award",
    category: "Restorative",
    details: [
      "Metal-free Zirconia crowns",
      "Porcelain-fused-to-metal (PFM) options",
      "Multi-unit dental bridges",
      "Onlays & inlays for partial damage",
      "Precision computer-aided CAD/CAM designs"
    ]
  }
];

export const WHY_CHOOSE_US = [
  { title: "Modern Dental Technology", desc: "Equipped with advanced digital X-rays, intraoral cameras, and laser dental equipment." },
  { title: "Highly Qualified Dentists", desc: "Our surgeons and specialists hold MDS degrees and have over a decade of clinical excellence." },
  { title: "Affordable Pricing", desc: "Transparent treatments plans with multiple budget and EMI options suited for everyone." },
  { title: "Friendly Staff", desc: "A welcoming, compassionate administrative and nursing staff that prioritizes your comfort." },
  { title: "Sterilized Environment", desc: "Class-B autoclave sterilization exceeding international safety and hygiene guidelines." },
  { title: "Flexible Appointment Scheduling", desc: "Convenient slots from morning to night, including emergency appointments." },
  { title: "Emergency Dental Services", desc: "Immediate 24/7 priority triage for severe dental pain, trauma, and accidents." },
  { title: "Patient-Centered Care", desc: "Every treatment plan is fully customized, explained, and tailored around your personal needs." }
];

export const STATS = [
  { value: "5000+", label: "Happy Patients" },
  { value: "10+", label: "Years Experience" },
  { value: "15+", label: "Dental Services" },
  { value: "98%", label: "Patient Satisfaction" }
];

export const DOCTORS: Doctor[] = [
  {
    name: "Dr. Rahul Sharma",
    role: "Chief Dental Surgeon",
    qualification: "BDS, MDS",
    experience: "12+ Years",
    specialization: "Cosmetic & Implant Dentistry",
    image: "/src/assets/images/dr_rahul_1782389520452.jpg",
    bio: "Dr. Rahul Sharma is a renowned expert in full-mouth reconstructions and cosmetic enhancements. He has successfully placed over 2000+ dental implants and is active in lecturing international dental bodies.",
    days: "Mon - Sat",
    hours: "9:00 AM - 5:00 PM"
  },
  {
    name: "Dr. Priya Mehta",
    role: "Senior Dentist",
    qualification: "BDS",
    experience: "8+ Years",
    specialization: "General & Family Dentistry",
    image: "/src/assets/images/dr_priya_1782389543967.jpg",
    bio: "Dr. Priya Mehta loves working with families and children. Her gentle approach ensures that patients of all ages feel completely safe and relaxed during their appointments.",
    days: "Mon - Sun",
    hours: "11:00 AM - 8:00 PM"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Rohan Singhal",
    rating: 5,
    treatment: "Root Canal Treatment",
    text: "The doctors are extremely professional and caring. My treatment was painless and comfortable.",
    date: "2 weeks ago"
  },
  {
    id: "2",
    name: "Meera Deshmukh",
    rating: 5,
    treatment: "Teeth Whitening",
    text: "I got my teeth whitening done here and the results were amazing. Highly recommended.",
    date: "1 month ago"
  },
  {
    id: "3",
    name: "Amit Patel",
    rating: 5,
    treatment: "Dental Crowns",
    text: "Very clean clinic with friendly staff. Great experience from consultation to treatment.",
    date: "3 weeks ago"
  }
];

export const FAQS: FAQ[] = [
  {
    id: "faq-1",
    question: "Is dental treatment painful?",
    answer: "Most treatments are performed using advanced pain management and local anesthetics, ensuring a highly comfortable, virtually pain-free experience.",
    category: "General"
  },
  {
    id: "faq-2",
    question: "How often should I visit a dentist?",
    answer: "It is strongly recommended to visit every six months for routine check-ups and professional teeth scaling to prevent plaque build-up and detect issues early.",
    category: "General"
  },
  {
    id: "faq-3",
    question: "Do you provide emergency dental care?",
    answer: "Yes! We offer same-day priority emergency appointments for severe pain, tooth abscesses, bleeding, or fractured/knocked-out teeth.",
    category: "Emergency"
  },
  {
    id: "faq-4",
    question: "Do you accept online appointments?",
    answer: "Yes, you can easily book your appointment online through our website's booking form, select your desired date and time, and instantly receive validation.",
    category: "Booking"
  }
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "smile-makeover",
    treatment: "Comprehensive Smile Makeover",
    description: "Laser teeth whitening combined with aesthetic ceramic alignment and scaling to correct staining and gaps.",
    beforeImage: "/src/assets/images/smile_before_1782389558166.jpg",
    afterImage: "/src/assets/images/smile_after_1782389574000.jpg"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Modern Autoclave and Sterilization Unit",
    category: "Equipment",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g2",
    title: "Premium Dental Ergonomic Patient Chair",
    category: "Clinic",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g3",
    title: "Digital Dental X-Ray & Diagnostics Station",
    category: "Equipment",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g4",
    title: "Comfortable and Clean Patient Reception Lounge",
    category: "Clinic",
    image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=600&q=80"
  }
];
