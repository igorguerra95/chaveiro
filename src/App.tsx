import React, { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import type { ContactServiceOption } from './types';

export default function App() {
  const [selectedService, setSelectedService] =
    useState<ContactServiceOption>('Emergência Geral');
  const [focusTrigger, setFocusTrigger] = useState(0);

  const handleGoToContact = useCallback((service?: ContactServiceOption) => {
    if (service) {
      setSelectedService(service);
    }
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
    setFocusTrigger((prev) => prev + 1);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-foreground">
      <Navbar onContactClick={() => handleGoToContact()} />

      <main>
        <HeroSection onCallNowClick={() => handleGoToContact('Emergência Geral')} />
        <ServicesSection onSelectServiceContact={(service) => handleGoToContact(service)} />
        <AboutSection onContactClick={() => handleGoToContact()} />
        <ContactSection selectedService={selectedService} focusTrigger={focusTrigger} />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
