import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { AIEstimator } from './components/AIEstimator';
import { Contact } from './components/Contact';
import { AdminDashboard } from './components/AdminDashboard';
import { ClientPortal } from './components/ClientPortal';
import { LegalModals } from './components/LegalModals';
import { CookieBanner } from './components/CookieBanner';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { Language, Project } from './types';
import { MessageSquare } from 'lucide-react';

export default function App() {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('nova_lang');
    return (['de', 'en', 'sq', 'it', 'fr', 'es'].includes(saved as Language)) ? (saved as Language) : 'de';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('nova_lang', newLang);
  };
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isClientPortalOpen, setIsClientPortalOpen] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'imprint' | 'terms' | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Business Website');

  const [projects, setProjects] = useState<Project[]>([
    {
      id: "brija",
      title: "BRIJA Autonoleggio",
      category: "Autovermietung & Fuhrpark",
      description: "Modern vehicle rental platform with real-time availability, digital check-in, booking management and multilingual support.",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      client: "BRIJA Rent a Car GmbH",
      duration: "3 Wochen",
      results: "+340% Online-Buchungen, Ladezeit unter 0.8s, 100% DSGVO-konform",
      featured: true,
      url: "https://nova-ai-workspace-640118299430.europe-west2.run.app",
      tags: ["React", "TypeScript", "Buchungssystem", "Tailwind CSS", "SEO"]
    },
    {
      id: "nexora-ai",
      title: "Nexora AI",
      category: "KI & Enterprise Automation",
      description: "AI-powered business automation platform including CRM, client portal, quotation management, project management and workflow automation.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      client: "Nova AI Studio",
      duration: "2 Wochen",
      results: "Vollständige Automatisierung von Kunden- und Projektprozessen",
      featured: true,
      url: "https://nexora-ai-48.ai.studio",
      tags: ["AI Platform", "CRM", "React", "Node.js", "Enterprise"]
    },
    {
      id: "nexa-ai",
      title: "Nexa AI – KI-SaaS für Handwerk & Betriebe",
      category: "KI & Betriebsinformatik",
      description: "Nexa AI ist eine hochmoderne, KI-gestützte SaaS-Plattform, speziell entwickelt für Handwerksbetriebe und mittelständische Unternehmen. Die Lösung revolutioniert den Büroalltag, indem sie Kundenanfragen, smarte Angebotserstellung, automatisierte Rechnungsstellung, Terminplanung und komplexe Betriebsabläufe in einer intuitiven, zentralen Benutzeroberfläche bündelt.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      client: "Nova AI Studio",
      duration: "2 Wochen",
      results: "-70% administrativer Aufwand, 100% digitale Prozesskette",
      featured: true,
      url: "https://nexa-640118299430.europe-west2.run.app",
      tags: ["React", "TypeScript", "KI-Automatisierung", "SaaS", "Handwerk"]
    }
  ]);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(err => console.error("Failed fetching projects:", err));

    const handleHash = () => {
      if (window.location.hash === '#admin') {
        setIsAdminOpen(true);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNavigate = (sectionId: string) => {
    if (isAdminOpen) {
      setIsAdminOpen(false);
    }
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    handleNavigate('contact');
  };

  const handleSelectPlan = (planName: string) => {
    setSelectedService(planName);
    handleNavigate('contact');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white selection:bg-cyan-500 selection:text-white font-sans antialiased">
      <Navbar
        lang={lang}
        setLang={setLang}
        isAdminOpen={isAdminOpen}
        setIsAdminOpen={setIsAdminOpen}
        onNavigate={handleNavigate}
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenClientPortal={() => setIsClientPortalOpen(true)}
      />

      {isClientPortalOpen && (
        <ClientPortal
          lang={lang}
          onClose={() => setIsClientPortalOpen(false)}
        />
      )}

      {isAdminOpen ? (
        <AdminDashboard
          lang={lang}
          projects={projects}
          setProjects={setProjects}
        />
      ) : (
        <main>
          <Hero lang={lang} onNavigate={handleNavigate} onOpenBooking={() => setIsBookingOpen(true)} />
          <About lang={lang} />
          <Services lang={lang} onSelectService={handleSelectService} />
          <Portfolio lang={lang} projects={projects} />
          <Pricing lang={lang} onSelectPlan={handleSelectPlan} />
          <AIEstimator lang={lang} />
          <FAQ lang={lang} />
          <Contact lang={lang} initialService={selectedService} onOpenBooking={() => setIsBookingOpen(true)} />
        </main>
      )}

      <Footer
        lang={lang}
        onOpenLegal={(type) => setLegalType(type)}
        onNavigate={handleNavigate}
      />

      <LegalModals
        type={legalType}
        onClose={() => setLegalType(null)}
        lang={lang}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        lang={lang}
      />

      <CookieBanner lang={lang} />

      {/* Floating WhatsApp Bubble */}
      <a
        href="https://wa.me/491602094764?text=Hallo%20Nova%20AI%20Studio,%20ich%20habe%20eine%20Frage%20zu%20euren%20Dienstleistungen."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-45 w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl shadow-emerald-600/40 hover:scale-110 transition-all group"
        title="WhatsApp Chat"
      >
        <MessageSquare className="w-7 h-7" />
        <span className="absolute right-full mr-3 bg-[#13131a] border border-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          WhatsApp Chat
        </span>
      </a>
    </div>
  );
}

