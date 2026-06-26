import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import BeforeAfter from "./components/BeforeAfter";
import Gallery from "./components/Gallery";
import Doctors from "./components/Doctors";
import Testimonials from "./components/Testimonials";
import AppointmentForm from "./components/AppointmentForm";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Dashboard from "./components/Dashboard";
import FloatingActions from "./components/FloatingActions";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [dashboardRefreshTrigger, setDashboardRefreshTrigger] = useState(0);
  
  const [prefilledTreatment, setPrefilledTreatment] = useState("");
  const [prefilledDoctor, setPrefilledDoctor] = useState("");

  // Smooth Scroll with Header Offset
  const handleScrollTo = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 120; // Accounts for sticky navbar height and banners
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Scroll Spy to update Navbar active indicator
  useEffect(() => {
    const sections = ["home", "about", "services", "why-us", "doctors", "gallery", "faq", "contact", "appointment"];
    
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px", // Trigger when section is in active viewing area
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleBookService = (serviceTitle: string) => {
    setPrefilledTreatment(serviceTitle);
    handleScrollTo("appointment");
  };

  const handleBookDoctor = (doctorName: string) => {
    setPrefilledDoctor(doctorName);
    handleScrollTo("appointment");
  };

  const handleBookingSuccess = () => {
    // Trigger dashboard state refresh
    setDashboardRefreshTrigger((prev) => prev + 1);
  };

  const handleContactSuccess = () => {
    // Trigger dashboard state refresh
    setDashboardRefreshTrigger((prev) => prev + 1);
  };

  const handleClearPrefills = () => {
    setPrefilledTreatment("");
    setPrefilledDoctor("");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-600 selection:text-white antialiased">
      {/* Navigation & Emergency alert banner */}
      <Navbar
        onScrollTo={handleScrollTo}
        activeSection={activeSection}
        onOpenDashboard={() => setIsDashboardOpen(true)}
      />

      <main>
        {/* Hero Banner Section */}
        <Hero onBookClick={() => handleScrollTo("appointment")} />

        {/* Welcome / Clinic Overview */}
        <About />

        {/* Dynamic Services Catalog */}
        <Services onBookService={handleBookService} />

        {/* Key Trust Pillars & Stats */}
        <WhyChooseUs />

        {/* Interactive Before & After comparison slider */}
        <BeforeAfter />

        {/* Expert Clinicians Profile Cards */}
        <Doctors onBookDoctor={handleBookDoctor} />

        {/* Clinic Photo Gallery */}
        <Gallery />

        {/* Patient Reviews Slider */}
        <Testimonials />

        {/* Dynamic Appointment Form Booking */}
        <AppointmentForm
          prefilledTreatment={prefilledTreatment}
          prefilledDoctor={prefilledDoctor}
          onClearPrefills={handleClearPrefills}
          onBookingSuccess={handleBookingSuccess}
        />

        {/* FAQ Accordions */}
        <FAQ />

        {/* Location Map & Inquiries */}
        <Contact onContactSuccess={handleContactSuccess} />
      </main>

      {/* Persistent Call & WhatsApp triggers */}
      <FloatingActions />

      {/* Clinician's log and SMTP simulators dashboard */}
      <Dashboard
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        refreshTrigger={dashboardRefreshTrigger}
      />

      {/* Footer Section */}
      <Footer onScrollTo={handleScrollTo} />
    </div>
  );
}
