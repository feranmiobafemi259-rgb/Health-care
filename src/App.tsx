import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { DoctorsSection } from './components/DoctorsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { AppointmentSection, type BookingPrefill } from './components/AppointmentSection';
import { Footer } from './components/Footer';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  const scrollToBooking = (nextPrefill?: Omit<BookingPrefill, 'timestamp'>) => {
    if (nextPrefill) {
      setBookingPrefill({
        ...nextPrefill,
        timestamp: Date.now(),
      });
    }
    const target = document.getElementById('book');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFB] text-[#26343D]">
      <Header onBookClick={() => scrollToBooking()} />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection onBookClick={() => scrollToBooking()} />

        {/* 2. Trust & Credibility */}
        <TrustSection />

        {/* 3. Healthcare Services */}
        <ServicesSection
          onSelectServiceForBooking={(service, clinic) =>
            scrollToBooking({ service, clinic })
          }
        />

        {/* 4. Why Choose Us (About, Clinic Locations & Coverage) */}
        <AboutSection
          onBookClick={() => scrollToBooking()}
          onSelectClinicForBooking={(clinic) => scrollToBooking({ clinic })}
        />

        {/* 5. How It Works */}
        <HowItWorksSection onBookClick={() => scrollToBooking()} />

        {/* 6. Meet Our Doctors */}
        <DoctorsSection
          onSelectPhysician={(physician, clinic, service) =>
            scrollToBooking({ physician, clinic, service })
          }
        />

        {/* 7. Patient Testimonials (Clearly Labeled Sample Content) */}
        <TestimonialsSection onBookClick={() => scrollToBooking()} />

        {/* 8. FAQ Section */}
        <FaqSection onBookClick={() => scrollToBooking()} />

        {/* 9. Final Call to Action & Appointment Request */}
        <AppointmentSection prefill={bookingPrefill} />
      </main>

      <Footer />
    </div>
  );
}
