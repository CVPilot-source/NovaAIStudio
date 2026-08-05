export const translations = {
  de: {
    nav: {
      home: "Startseite",
      about: "Über uns",
      services: "Leistungen",
      portfolio: "Portfolio",
      pricing: "Preise",
      faq: "FAQ",
      contact: "Kontakt",
      admin: "Admin",
      bookCall: "Termin buchen"
    },
    hero: {
      badge: "Professionelle Web- & KI-Agentur für maßgeschneiderte Lösungen",
      title1: "Maßgeschneiderte Websites",
      title2: "& Digitale Lösungen",
      subtitle: "Wir entwickeln professionelle Webanwendungen, moderne Websites und intelligente Buchungssysteme für zukunftsorientierte Unternehmen. Transparent, zuverlässig und auf höchstem technischem Niveau.",
      ctaPrimary: "Kostenloses Erstgespräch anfordern",
      ctaSecondary: "Portfolio ansehen",
      stat1: "Modernes UI/UX Design",
      stat2: "Responsive & SEO Optimiert",
      stat3: "Sichere Entwicklung"
    },
    about: {
      tag: "Über Nova AI Studio",
      title: "Qualität, Transparenz & Technische Präzision",
      desc1: "Nova AI Studio steht für saubere Software-Architektur und durchdachtes Webdesign. Wir setzen auf individuelle Programmierung statt starrer Templates, um exakt die Lösung zu schaffen, die Ihr Unternehmen voranbringt.",
      desc2: "Von der ersten Konzeption über die Entwicklung bis hin zum langfristigen Betrieb begleiten wir Sie partnerschaftlich und auf Augenhöhe.",
      item1: "100% Maßanfertigung nach Ihren Anforderungen",
      item2: "Optimierte Ladezeiten & saubere Code-Basis",
      item3: "Sichere Implementierung & DSGVO-konform",
      item4: "Persönliche Betreuung & transparente Kommunikation",
      standardLabel: "Agentur-Standard",
      valueLabel: "Individuelle Umsetzung",
      eliteBadge: "Professional"
    },
    services: {
      tag: "Unsere Leistungen",
      title: "Professionelle Digitale Lösungen",
      subtitle: "Alles aus einer Hand – von der modernen Unternehmenswebsite bis zum maßgeschneiderten Buchungssystem.",
      inquiryBtn: "Projekt starten",
      list: [
        {
          title: "Business Websites",
          desc: "Moderne, performante Unternehmenswebsites mit React & Tailwind CSS. Ultraschnell, responsive und conversion-fokussiert.",
          icon: "Globe"
        },
        {
          title: "E-Commerce Websites",
          desc: "Professionelle Online-Shops mit sicheren Zahlungsmethoden, reibungslosem Checkout und effizientem Produktmanagement.",
          icon: "ShoppingBag"
        },
        {
          title: "Booking Systems",
          desc: "Maßgeschneiderte Reservierungs- und Buchungsplattformen mit Kalenderintegration und automatisierten Bestätigungen.",
          icon: "Calendar"
        },
        {
          title: "AI Integrations",
          desc: "Praxisorientierte KI-Integrationen, intelligente Assistenten und automatisierte Datenverarbeitung für maximale Effizienz.",
          icon: "Bot"
        },
        {
          title: "CRM Systems",
          desc: "Übersichtliche Dashboards zur Verwaltung von Kunden, Leads, Anfragen und internen Geschäftsprozessen.",
          icon: "Users"
        },
        {
          title: "Business Automation",
          desc: "Verbindung von APIs und Tools (Zapier, Webhooks), um manuelle Workflows zu automatisieren.",
          icon: "Zap"
        },
        {
          title: "SEO",
          desc: "Technische Suchmaschinenoptimierung (SEO) für beste Auffindbarkeit bei Google und blitzschnelle Ladezeiten.",
          icon: "TrendingUp"
        },
        {
          title: "Website Maintenance",
          desc: "Zuverlässiger Betrieb, regelmäßige Sicherheitsupdates, Backups und direkter technischer Support.",
          icon: "ShieldCheck"
        }
      ]
    },
    portfolio: {
      tag: "Referenzen & Projekte",
      title: "Unsere Referenzprojekte",
      subtitle: "Entdecken Sie ausgewählte reale Kundenprojekte und unsere Philosophie.",
      featuredBadge: "Reale Kundenreferenz",
      conceptBadge: "Nächste Erfolgsgeschichte",
      viewProject: "Projekt Details",
      visitSite: "Live ansehen",
      devTimeUnit: "Entwicklungszeit:",
      clientLabel: "Kunde:",
      kpiTitle: "Projekt-Details & Technologien:",
      durationLabel: "Umsetzungszeitraum:",
      close: "Schließen",
      openLive: "Live-Vorschau öffnen"
    },
    projectsList: [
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
    ],
    pricing: {
      tag: "Transparente Investition",
      title: "Realistische Startpreise & Pakete",
      subtitle: "Klare Konditionen für Ihren digitalen Erfolg. Jedes Projekt erhält ein individuelles Angebot basierend auf den Anforderungen des Kunden.",
      popular: "Empfohlen",
      chooseBtn: "Angebot anfordern",
      customTitle: "Individuelle Enterprise-Lösung",
      customDesc: "Sie haben spezielle Anforderungen, komplexe Schnittstellen oder benötigen eine maßgeschneiderte Software-Architektur?",
      customBtn: "Individuelle Anfrage senden",
      quoteNotice: "Jedes Projekt erhält ein individuelles Angebot basierend auf den Anforderungen des Kunden.",
      plans: [
        {
          name: "Starter Website",
          price: "ab €399",
          period: "einmalig",
          desc: "Ideal für den professionellen Start von kleinen Unternehmen und Selbstständigen.",
          features: [
            "Moderne 1-Seiten Website (Landingpage)",
            "Mobil & Tablet optimiert (Responsive)",
            "Kontaktformular & WhatsApp Anbindung",
            "Basis SEO-Optimierung",
            "Schnelle Ladezeiten",
            "Lieferung in wenigen Tagen"
          ]
        },
        {
          name: "Business Website",
          price: "ab €899",
          period: "einmalig",
          desc: "Die umfassende Lösung für etablierte Unternehmen und Agenturen.",
          features: [
            "Bis zu 6 maßgeschneiderte Unterseiten",
            "Modernes UI/UX Design",
            "Mehrsprachigkeit auf Wunsch",
            "Kontakt- & Anfrageformulare",
            "Erweiterte SEO-Optimierung",
            "DSGVO-konforme Umsetzung"
          ]
        },
        {
          name: "Premium Website",
          price: "ab €1,799",
          period: "einmalig",
          desc: "Für höchste Ansprüche mit erweiterten Funktionen und individuellem Design.",
          features: [
            "Unbegrenzte Unterseiten",
            "Individuelle Animationen & Features",
            "CMS-Anbindung zur Selbstpflege",
            "Erweiterte Sicherheitsstandards",
            "Prioritäts-Support",
            "Optimiert für maximale Performance"
          ]
        },
        {
          name: "Booking Systems",
          price: "ab €2,500",
          period: "einmalig",
          desc: "Automatisierte Buchungs- und Reservierungsplattformen für Dienstleister.",
          features: [
            "Integriertes Buchungssystem",
            "Kalenderverwaltung & Zeitslots",
            "Automatisierte E-Mail Bestätigungen",
            "Kundenverwaltung (CRM)",
            "Zahlungsintegration",
            "Individuelle Workflows"
          ]
        },
        {
          name: "Custom Software",
          price: "Custom Quote",
          period: "nach Aufwand",
          desc: "Maßgeschneiderte Webanwendungen und Software-Lösungen für komplexe Prozesse.",
          features: [
            "Individuelle Architektur",
            "API-Schnittstellen & Datenbanken",
            "Spezielle Admin-Dashboards",
            "Skalierbare Cloud-Lösung",
            "Persönliche Betreuung",
            "Volle Eigentumsrechte am Code"
          ]
        },
        {
          name: "Maintenance",
          price: "ab €49",
          period: "Monat",
          desc: "Sorgenfreier Betrieb, regelmäßige Updates und technischer Support.",
          features: [
            "Regelmäßige Sicherheitsupdates",
            "Automatische Backups",
            "Uptime-Monitoring",
            "Kleine Text- & Bildanpassungen inklusive",
            "Direkter Support-Kanal",
            "Monatlich kündbar"
          ]
        }
      ]
    },
    faq: {
      tag: "Häufige Fragen",
      title: "Fragen & Antworten",
      subtitle: "Alles, was Sie über die Zusammenarbeit mit Nova AI Studio wissen müssen.",
      list: [
        {
          question: "Wie läuft die Zusammenarbeit mit Nova AI Studio ab?",
          answer: "Wir starten mit einem kostenlosen Erstgespräch, definieren präzise Ihre Anforderungen, erstellen ein transparentes Angebot und entwickeln Ihr Projekt termingerecht mit modernster Technologie."
        },
        {
          question: "Welche Technologien werden verwendet?",
          answer: "Wir setzen auf hochmoderne, skalierbare Technologien wie React, TypeScript, Tailwind CSS, Node.js und sichere Cloud-Infrastrukturen ohne veraltete Templates."
        },
        {
          question: "Wie lange dauert die Umsetzung eines Projekts?",
          answer: "Eine professionelle Starter-Website ist oft in wenigen Tagen einsatzbereit. Umfangreiche Business-Websites oder Buchungssysteme benötigen in der Regel 2 bis 4 Wochen."
        },
        {
          question: "Werden die Websites für Google optimiert (SEO)?",
          answer: "Ja, jede von uns entwickelte Website ist technisch perfekt für Suchmaschinen (SEO) und Höchstleistungen bei der Ladezeit optimiert."
        },
        {
          question: "Bieten Sie auch fortlaufende Wartung an?",
          answer: "Ja, mit unserem Wartungspaket ab 49 €/Monat sorgen wir für regelmäßige Updates, Backups, Sicherheit und direkten Support."
        }
      ]
    },
    estimator: {
      tag: "Projekt-Kalkulator",
      title: "Projektanforderung kalkulieren",
      subtitle: "Wählen Sie Ihre gewünschten Module und erhalten Sie eine strukturierte Übersicht.",
      typeLabel: "Projekttyp",
      featuresLabel: "Gewünschte Module & Features",
      budgetLabel: "Ungefähres Budget",
      descLabel: "Projektbeschreibung",
      submit: "Angebot anfordern",
      analyzing: "Kalkuliere Anforderungen...",
      resultTitle: "Ihre Projekt-Zusammenfassung",
      duration: "Geschätzter Zeitrahmen:",
      package: "Empfohlenes Paket:",
      price: "Richtwert:",
      nextSteps: "Nächste Schritte:",
      resultBadge: "Kalkulation",
      placeholderDesc: "Bitte wählen Sie links Ihre Anforderungen aus, um eine Übersicht zu erhalten."
    },
    contact: {
      tag: "Kontakt & Beratung",
      title: "Sprechen Sie mit uns",
      subtitle: "Haben Sie Fragen oder ein konkretes Projekt? Schreiben Sie uns direkt.",
      hqDesc: "Wir arbeiten eng mit unseren Kunden zusammen. Kontaktieren Sie uns für eine unverbindliche und transparente Beratung.",
      name: "Ihr Name / Unternehmen",
      company: "Firmenname (optional)",
      email: "E-Mail-Adresse",
      phone: "Telefonnummer",
      service: "Gewünschte Dienstleistung",
      budget: "Ungefähres Budget",
      message: "Ihre Nachricht",
      privacyConsent: "Ich stimme der Verarbeitung meiner Daten gemäß der Datenschutzerklärung zu.",
      submit: "Nachricht absenden",
      successTitle: "Nachricht erfolgreich gesendet!",
      success: "Vielen Dank für Ihre Anfrage. Wir haben Ihre Nachricht erhalten und melden uns zeitnah bei info@novaaistudio.de.",
      whatsappText: "Oder kontaktieren Sie uns direkt via WhatsApp",
      bookTitle: "Erstgespräch buchen",
      bookDesc: "Wählen Sie einen passenden Termin für ein unverbindliches Gespräch mit unserem Team.",
      bookConsultation: "Termin vereinbaren"
    },
    admin: {
      title: "Nova AI Studio - Admin Dashboard",
      subtitle: "Verwaltung von Projekten, Leads und Agentur-Daten",
      tabOverview: "Übersicht",
      tabProjects: "Projekte",
      tabLeads: "Leads & Anfragen",
      tabInvoices: "Rechnungen",
      addProject: "+ Neues Projekt",
      totalRevenue: "Projekt-Volumen",
      activeLeads: "Offene Anfragen",
      completedProjects: "Projekte gesamt",
      clientSatisfaction: "Service-Qualität"
    },
    footer: {
      rights: "© 2026 Nova AI Studio. Alle Rechte vorbehalten.",
      privacy: "Datenschutz",
      imprint: "Impressum",
      terms: "AGB"
    },
    cookie: {
      title: "Cookie-Einstellungen & Datenschutz",
      desc: "Wir verwenden Cookies und Analysetools, um die Funktionalität unserer Website zu gewährleisten und zu optimieren.",
      acceptAll: "Alle akzeptieren",
      acceptEssential: "Nur essenzielle",
      privacyLink: "Datenschutz"
    },
    booking: {
      title: "Termin für Erstgespräch vereinbaren",
      subtitle: "Wählen Sie Ihren Wunschtermin für ein kurzes Kennenlernen.",
      step1: "Datum & Uhrzeit",
      step2: "Ihre Kontaktdaten",
      dateLabel: "Datum wählen",
      timeLabel: "Uhrzeit wählen",
      serviceLabel: "Themenbereich",
      name: "Vollständiger Name",
      email: "E-Mail-Adresse",
      phone: "Telefonnummer",
      back: "Zurück",
      next: "Weiter",
      confirm: "Verbindlich buchen",
      successTitle: "Termin erfolgreich gebucht!",
      successDesc: "Vielen Dank! Wir haben Ihnen die Details zum Termin per E-Mail gesendet.",
      close: "Schließen"
    },
    legal: {
      imprint: {
        title: "Impressum",
        subtitle: "Angaben gemäß § 5 TMG",
        company: "Nova AI Studio GmbH",
        address: "Deutschland",
        rep: "Vertreten durch: Geschäftsführung",
        contact: "Kontakt: E-Mail: info@novaaistudio.de | Telefon: +49 (0) 160 2094764",
        vat: "Umsatzsteuer-ID: DE348291024"
      },
      privacy: {
        title: "Datenschutzerklärung (DSGVO)",
        p1: "Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Die Nutzung unserer Website ist ohne Angabe personenbezogener Daten möglich.",
        p2: "Soweit auf unseren Seiten personenbezogene Daten erhoben werden, erfolgt dies stets auf freiwilliger Basis.",
        p3: "Ihre Daten werden ohne Ihre ausdrückliche Zustimmung nicht an Dritte weitergegeben."
      },
      terms: {
        title: "Allgemeine Geschäftsbedingungen (AGB)",
        p1: "1. Geltungsbereich: Für alle Verträge zwischen Nova AI Studio und unseren Kunden gelten ausschließlich diese AGB.",
        p2: "2. Leistungsumfang: Wir erstellen maßgeschneiderte Webanwendungen und Softwaredienstleistungen.",
        p3: "3. Gewährleistung: Wir garantieren professionelle Umsetzung nach aktuellen Standards."
      }
    },
    cta: {
      consultation: "Kostenloses Erstgespräch anfordern",
      quote: "Angebot anfordern",
      startProject: "Projekt starten",
      contactUs: "Kontakt aufnehmen"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      portfolio: "Portfolio",
      pricing: "Pricing",
      faq: "FAQ",
      contact: "Contact",
      admin: "Admin",
      bookCall: "Book Call"
    },
    hero: {
      badge: "Professional Web & AI Agency for Tailored Solutions",
      title1: "Tailored Websites",
      title2: "& Digital Solutions",
      subtitle: "We develop professional web applications, modern websites, and intelligent booking systems for forward-thinking companies. Transparent, reliable, and at the highest technical level.",
      ctaPrimary: "Request a Free Consultation",
      ctaSecondary: "View Portfolio",
      stat1: "Modern UI/UX Design",
      stat2: "Responsive & SEO Optimized",
      stat3: "Secure Development"
    },
    about: {
      tag: "About Nova AI Studio",
      title: "Quality, Transparency & Technical Precision",
      desc1: "Nova AI Studio stands for clean software architecture and thoughtful web design. We rely on custom programming instead of rigid templates to create exactly the solution your business needs.",
      desc2: "From initial conception and development to long-term operation, we support you as a reliable partner at eye level.",
      item1: "100% Custom built to your requirements",
      item2: "Optimized load times & clean codebase",
      item3: "Secure implementation & GDPR compliant",
      item4: "Personal support & transparent communication",
      standardLabel: "Agency Standard",
      valueLabel: "Custom Execution",
      eliteBadge: "Professional"
    },
    services: {
      tag: "Our Services",
      title: "Professional Digital Solutions",
      subtitle: "Everything from a single source – from the modern corporate website to the custom booking system.",
      inquiryBtn: "Start Your Project",
      list: [
        {
          title: "Business Websites",
          desc: "Modern, high-performance corporate websites with React & Tailwind CSS. Ultra-fast, responsive, and conversion-focused.",
          icon: "Globe"
        },
        {
          title: "E-Commerce Websites",
          desc: "Professional online stores with secure payment gateways, smooth checkout, and efficient product management.",
          icon: "ShoppingBag"
        },
        {
          title: "Booking Systems",
          desc: "Tailored reservation and booking platforms with calendar integration and automated confirmations.",
          icon: "Calendar"
        },
        {
          title: "AI Integrations",
          desc: "Practical AI integrations, intelligent assistants, and automated data processing for maximum efficiency.",
          icon: "Bot"
        },
        {
          title: "CRM Systems",
          desc: "Clear dashboards for managing clients, leads, inquiries, and internal business workflows.",
          icon: "Users"
        },
        {
          title: "Business Automation",
          desc: "Connecting APIs and tools (Zapier, webhooks) to automate manual workflows.",
          icon: "Zap"
        },
        {
          title: "SEO",
          desc: "Technical search engine optimization (SEO) for top Google visibility and lightning-fast loading speeds.",
          icon: "TrendingUp"
        },
        {
          title: "Website Maintenance",
          desc: "Reliable operation, regular security updates, backups, and direct technical support.",
          icon: "ShieldCheck"
        }
      ]
    },
    portfolio: {
      tag: "References & Projects",
      title: "Our Reference Projects",
      subtitle: "Discover selected real client projects and our philosophy.",
      featuredBadge: "Real Client Reference",
      conceptBadge: "Next Success Story",
      viewProject: "Project Details",
      visitSite: "Visit Live",
      devTimeUnit: "Development Time:",
      clientLabel: "Client:",
      kpiTitle: "Project Details & Technologies:",
      durationLabel: "Implementation Period:",
      close: "Close",
      openLive: "Open Live Preview"
    },
    projectsList: [
      {
        id: "brija",
        title: "BRIJA Autonoleggio",
        category: "Car Rental & Fleet",
        description: "Modern vehicle rental platform with real-time availability, digital check-in, booking management and multilingual support.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
        client: "BRIJA Rent a Car GmbH",
        duration: "3 Weeks",
        results: "+340% Online bookings, sub-0.8s load time, 100% GDPR compliant",
        featured: true,
        url: "https://nova-ai-workspace-640118299430.europe-west2.run.app",
        tags: ["React", "TypeScript", "Booking System", "Tailwind CSS", "SEO"]
      },
      {
        id: "nexora-ai",
        title: "Nexora AI",
        category: "AI & Enterprise Automation",
        description: "AI-powered business automation platform including CRM, client portal, quotation management, project management and workflow automation.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        client: "Nova AI Studio",
        duration: "2 Weeks",
        results: "Complete automation of customer and project workflows",
        featured: true,
        url: "https://nexora-ai-48.ai.studio",
        tags: ["AI Platform", "CRM", "React", "Node.js", "Enterprise"]
      },
      {
        id: "nexa-ai",
        title: "Nexa AI – AI SaaS for Trades & Businesses",
        category: "AI & Business Operations",
        description: "Nexa AI is a state-of-the-art AI-powered SaaS platform specially designed for trade businesses and SMEs. The solution revolutionizes daily office work by combining customer inquiries, smart quoting, automated invoicing, scheduling, and complex business workflows into an intuitive central interface.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        client: "Nova AI Studio",
        duration: "2 Weeks",
        results: "-70% administrative overhead, 100% digital workflow",
        featured: true,
        url: "https://nexa-640118299430.europe-west2.run.app",
        tags: ["React", "TypeScript", "AI Automation", "SaaS", "Trades"]
      }
    ],
    pricing: {
      tag: "Transparent Investment",
      title: "Realistic Starting Prices & Packages",
      subtitle: "Clear conditions for your digital success. Every project receives an individual quotation based on the client's requirements.",
      popular: "Recommended",
      chooseBtn: "Request a Free Quote",
      customTitle: "Custom Enterprise Solution",
      customDesc: "Do you have special requirements, complex interfaces, or need a tailored software architecture?",
      customBtn: "Send Custom Inquiry",
      quoteNotice: "Every project receives an individual quotation based on the client's requirements.",
      plans: [
        {
          name: "Starter Website",
          price: "from €399",
          period: "one-time",
          desc: "Ideal for the professional start of small businesses and freelancers.",
          features: [
            "Modern 1-page website (Landing page)",
            "Mobile & tablet optimized (Responsive)",
            "Contact form & WhatsApp integration",
            "Basic SEO optimization",
            "Fast load times",
            "Delivery in a few days"
          ]
        },
        {
          name: "Business Website",
          price: "from €899",
          period: "one-time",
          desc: "The comprehensive solution for established companies and agencies.",
          features: [
            "Up to 6 custom subpages",
            "Modern UI/UX design",
            "Multilingual upon request",
            "Contact & inquiry forms",
            "Advanced SEO optimization",
            "GDPR-compliant implementation"
          ]
        },
        {
          name: "Premium Website",
          price: "from €1,799",
          period: "one-time",
          desc: "For highest demands with advanced features and custom design.",
          features: [
            "Unlimited subpages",
            "Custom animations & features",
            "CMS integration for self-management",
            "Advanced security standards",
            "Priority support",
            "Optimized for maximum performance"
          ]
        },
        {
          name: "Booking Systems",
          price: "from €2,500",
          period: "one-time",
          desc: "Automated booking and reservation platforms for service providers.",
          features: [
            "Integrated booking system",
            "Calendar management & time slots",
            "Automated email confirmations",
            "Client management (CRM)",
            "Payment integration",
            "Custom workflows"
          ]
        },
        {
          name: "Custom Software",
          price: "Custom Quote",
          period: "based on scope",
          desc: "Tailored web applications and software solutions for complex processes.",
          features: [
            "Custom architecture",
            "API interfaces & databases",
            "Special admin dashboards",
            "Scalable cloud solution",
            "Personal support",
            "Full ownership of code"
          ]
        },
        {
          name: "Maintenance",
          price: "from €49",
          period: "month",
          desc: "Worry-free operation, regular updates, and technical support.",
          features: [
            "Regular security updates",
            "Automatic backups",
            "Uptime monitoring",
            "Minor text & image changes included",
            "Direct support channel",
            "Cancel monthly"
          ]
        }
      ]
    },
    faq: {
      tag: "Frequently Asked Questions",
      title: "Questions & Answers",
      subtitle: "Everything you need to know about working with Nova AI Studio.",
      list: [
        {
          question: "How does collaboration work with Nova AI Studio?",
          answer: "We start with a free consultation, precisely define your requirements, provide a transparent quote, and develop your project on time using state-of-the-art technology."
        },
        {
          question: "What technologies do you use?",
          answer: "We rely on cutting-edge, scalable technologies such as React, TypeScript, Tailwind CSS, Node.js, and secure cloud infrastructure without outdated templates."
        },
        {
          question: "How long does a project take to complete?",
          answer: "A professional starter website is often ready in a few days. Comprehensive business websites or booking systems typically take 2 to 4 weeks."
        },
        {
          question: "Are websites optimized for Google (SEO)?",
          answer: "Yes, every website we develop is technically optimized for search engines (SEO) and peak loading performance."
        },
        {
          question: "Do you offer ongoing maintenance?",
          answer: "Yes, with our maintenance package starting at €49/month, we ensure regular updates, backups, security, and direct support."
        }
      ]
    },
    estimator: {
      tag: "Project Estimator",
      title: "Calculate Project Requirements",
      subtitle: "Select your desired modules and get a structured overview.",
      typeLabel: "Project Type",
      featuresLabel: "Desired Modules & Features",
      budgetLabel: "Approximate Budget",
      descLabel: "Project Description",
      submit: "Get a Free Quote",
      analyzing: "Calculating requirements...",
      resultTitle: "Your Project Summary",
      duration: "Estimated Timeframe:",
      package: "Recommended Package:",
      price: "Reference Price:",
      nextSteps: "Next Steps:",
      resultBadge: "Calculation",
      placeholderDesc: "Please select your requirements on the left to get an overview."
    },
    contact: {
      tag: "Contact & Consultation",
      title: "Talk to Us",
      subtitle: "Do you have questions or a specific project? Write to us directly.",
      hqDesc: "We work closely with our clients. Contact us for a non-binding and transparent consultation.",
      name: "Your Name / Company",
      company: "Company Name (optional)",
      email: "Email Address",
      phone: "Phone Number",
      service: "Desired Service",
      budget: "Approximate Budget",
      message: "Your Message",
      privacyConsent: "I agree to the processing of my data in accordance with the privacy policy.",
      submit: "Send Message",
      successTitle: "Message Successfully Sent!",
      success: "Thank you for your inquiry. We have received your message and will get back to you promptly at info@novaaistudio.de.",
      whatsappText: "Or contact us directly via WhatsApp",
      bookTitle: "Book Consultation",
      bookDesc: "Choose a suitable time for a non-binding discussion with our team.",
      bookConsultation: "Schedule Appointment"
    },
    admin: {
      title: "Nova AI Studio - Admin Dashboard",
      subtitle: "Management of projects, leads, and agency data",
      tabOverview: "Overview",
      tabProjects: "Projects",
      tabLeads: "Leads & Inquiries",
      tabInvoices: "Invoices",
      addProject: "+ New Project",
      totalRevenue: "Project Volume",
      activeLeads: "Open Inquiries",
      completedProjects: "Total Projects",
      clientSatisfaction: "Service Quality"
    },
    footer: {
      rights: "© 2026 Nova AI Studio. All rights reserved.",
      privacy: "Privacy Policy",
      imprint: "Imprint",
      terms: "Terms"
    },
    cookie: {
      title: "Cookie Settings & Privacy",
      desc: "We use cookies and analytics tools to ensure and optimize the functionality of our website.",
      acceptAll: "Accept All",
      acceptEssential: "Essential Only",
      privacyLink: "Privacy Policy"
    },
    booking: {
      title: "Schedule Consultation Appointment",
      subtitle: "Choose your preferred time for a brief introduction.",
      step1: "Date & Time",
      step2: "Your Contact Details",
      dateLabel: "Select Date",
      timeLabel: "Select Time",
      serviceLabel: "Topic Area",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      back: "Back",
      next: "Next",
      confirm: "Book Appointment",
      successTitle: "Appointment Successfully Booked!",
      successDesc: "Thank you! We have sent you the appointment details by email.",
      close: "Close"
    },
    legal: {
      imprint: {
        title: "Imprint",
        subtitle: "Information according to § 5 TMG",
        company: "Nova AI Studio GmbH",
        address: "Germany",
        rep: "Represented by: Management",
        contact: "Contact: Email: info@novaaistudio.de | Phone: +49 (0) 160 2094764",
        vat: "VAT ID: DE348291024"
      },
      privacy: {
        title: "Privacy Policy (GDPR)",
        p1: "We take the protection of your personal data very seriously. The use of our website is possible without providing personal data.",
        p2: "Insofar as personal data is collected on our pages, this is always done on a voluntary basis.",
        p3: "Your data will not be passed on to third parties without your explicit consent."
      },
      terms: {
        title: "Terms and Conditions",
        p1: "1. Scope: These Terms and Conditions apply exclusively to all contracts between Nova AI Studio and our clients.",
        p2: "2. Scope of Services: We create custom web applications and software services.",
        p3: "3. Warranty: We guarantee professional execution according to current standards."
      }
    },
    cta: {
      consultation: "Request a Free Consultation",
      quote: "Get a Free Quote",
      startProject: "Start Your Project",
      contactUs: "Contact Us"
    }
  },
  sq: {
    nav: {
      home: "Kryefaqja",
      about: "Rreth Nesh",
      services: "Shërbimet",
      portfolio: "Portofoli",
      pricing: "Çmimet",
      faq: "FAQ",
      contact: "Kontakt",
      admin: "Admin",
      bookCall: "Rezervo"
    },
    hero: {
      badge: "Agjenci Profesionale Web & AI për Zgjidhje të Personalizuara",
      title1: "Uebsajte të Personalizuara",
      title2: "& Zgjidhje Digjitale",
      subtitle: "Ne zhvillojmë aplikacione ueb profesionale, uebsajte moderne dhe sisteme rezervimi inteligjente për kompani që shikojnë nga e ardhmja. Transparente, të besueshme dhe në nivelin më të lartë teknik.",
      ctaPrimary: "Kërko Konsultim Falas",
      ctaSecondary: "Shiko Portofolin",
      stat1: "Dizajn Modern UI/UX",
      stat2: "Responsive & I Optimizuar për SEO",
      stat3: "Zhvillim i Sigurt"
    },
    about: {
      tag: "Rreth Nova AI Studio",
      title: "Cilësi, Transparencë & Precizitet Teknik",
      desc1: "Nova AI Studio përfaqëson arkitekturë të pastër softuerike dhe web design të menduar mirë. Ne mbështetemi në programim të personalizuar në vend të shablloneve të ngurta për të krijuar saktësisht zgjidhjen që i duhet biznesit tuaj.",
      desc2: "Nga konceptimi fillestar dhe zhvillimi deri te operimi afatgjatë, ne ju mbështesim si një partner i besueshëm në çdo hap.",
      item1: "100% Punë me porosi sipas kërkesave tuaja",
      item2: "Kohë ngarkimi të optimizuara & kod i pastër",
      item3: "Implementim i sigurt & në përputhje me GDPR",
      item4: "Mbështetje personale & komunikim transparent",
      standardLabel: "Standardi i Agjencisë",
      valueLabel: "Zbatim i Personalizuar",
      eliteBadge: "Professional"
    },
    services: {
      tag: "Shërbimet Tona",
      title: "Zgjidhje Profesionale Digjitale",
      subtitle: "Gjithçka nga një burim i vetëm – nga uebsajti modern i kompanisë deri te sistemi i personalizuar i rezervimit.",
      inquiryBtn: "Fillo Projektin",
      list: [
        {
          title: "Business Websites",
          desc: "Uebsajte moderne korporatash me performancë të lartë me React & Tailwind CSS. Ultra të shpejta, responsive dhe të fokusuara te konvertimi.",
          icon: "Globe"
        },
        {
          title: "E-Commerce Websites",
          desc: "Dyqane profesionale online me mundësi të sigurta pagese, arkë të qetë dhe menaxhim efikas të produkteve.",
          icon: "ShoppingBag"
        },
        {
          title: "Booking Systems",
          desc: "Platforma rezervimi të personalizuara me integrim kalendarit dhe konfirmime të automatizuara.",
          icon: "Calendar"
        },
        {
          title: "AI Integrations",
          desc: "Integrime praktike AI, asistente inteligjente dhe përpunim i automatizuar i të dhënave për efiçencë maksimale.",
          icon: "Bot"
        },
        {
          title: "CRM Systems",
          desc: "Panele të qarta për menaxhimin e klientëve, drejtuesve, kërkesave dhe rrjedhave të brendshme të punës.",
          icon: "Users"
        },
        {
          title: "Business Automation",
          desc: "Lidhja e API-ve dhe mjeteve (Zapier, webhooks) për të automatizuar proceset manuale.",
          icon: "Zap"
        },
        {
          title: "SEO",
          desc: "Optimizim teknik për motorët e kërkimit (SEO) për dukshmëri maksimale në Google dhe shpejtësi të lartë.",
          icon: "TrendingUp"
        },
        {
          title: "Website Maintenance",
          desc: "Operim i besueshëm, përditësime të rregullta sigurie, kopje rezervë dhe mbështetje direkte teknike.",
          icon: "ShieldCheck"
        }
      ]
    },
    portfolio: {
      tag: "Referenca & Projekte",
      title: "Projektet tona Referencë",
      subtitle: "Zbuloni projekte reale të klientëve dhe filozofinë tonë.",
      featuredBadge: "Referencë Reale e Klientit",
      conceptBadge: "Historia e Ardhshme e Suksesit",
      viewProject: "Detajet e Projektit",
      visitSite: "Shiko Live",
      devTimeUnit: "Koha e Zhvillimit:",
      clientLabel: "Klienti:",
      kpiTitle: "Detajet e Projektit & Teknologjitë:",
      durationLabel: "Periudha e Zbatimit:",
      close: "Mbyll",
      openLive: "Hap Pamjen Live"
    },
    projectsList: [
      {
        id: "brija",
        title: "BRIJA Autonoleggio",
        category: "Qira Automjetesh & Flotë",
        description: "Modern vehicle rental platform with real-time availability, digital check-in, booking management and multilingual support.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
        client: "BRIJA Rent a Car GmbH",
        duration: "3 Javë",
        results: "+340% Rezervime online, shpejtësi ngarkimi nën 0.8s, 100% në përputhje me GDPR",
        featured: true,
        url: "https://nova-ai-workspace-640118299430.europe-west2.run.app",
        tags: ["React", "TypeScript", "Sistem Rezervimi", "Tailwind CSS", "SEO"]
      },
      {
        id: "nexora-ai",
        title: "Nexora AI",
        category: "AI & Enterprise Automation",
        description: "AI-powered business automation platform including CRM, client portal, quotation management, project management and workflow automation.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        client: "Nova AI Studio",
        duration: "2 Javë",
        results: "Automatizim i plotë i proceseve të klientëve dhe projekteve",
        featured: true,
        url: "https://nexora-ai-48.ai.studio",
        tags: ["AI Platform", "CRM", "React", "Node.js", "Enterprise"]
      },
      {
        id: "nexa-ai",
        title: "Nexa AI – SaaS i Inteligjencës Artificiale për Bizneset & Zanatet",
        category: "AI & Operacionet e Biznesit",
        description: "Nexa AI është një platformë SaaS e fuqizuar nga AI, e krijuar posaçërisht për bizneset e zanateve dhe ndërmarrjet e mesme. Zgjidhja revolucionarizon punën e përditshme të zyrës duke kombinuar kërkesat e klientëve, kuotimin e zgjuar, faturimin e automatizuar, planifikimin dhe fluksin e punës në një ndërfaqe qendrore intuitive.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        client: "Nova AI Studio",
        duration: "2 Javë",
        results: "-70% ngarkesë administrative, 100% proces dixhital",
        featured: true,
        url: "https://nexa-640118299430.europe-west2.run.app",
        tags: ["React", "TypeScript", "Automatizim AI", "SaaS", "Zanate"]
      }
    ],
    pricing: {
      tag: "Investim Transparent",
      title: "Çmime Realiste Fillestare & Paketa",
      subtitle: "Kushte të qarta për suksesin tuaj digjital. Çdo projekt merr një kuotim individual bazuar në kërkesat e klientit.",
      popular: "E Rekomanduar",
      chooseBtn: "Kërko Ofertë",
      customTitle: "Zgjidhje e Personalizuar Enterprise",
      customDesc: "Keni kërkesa speciale, ndërfaqe komplekse ose keni nevojë për një arkitekturë softuerike të personalizuar?",
      customBtn: "Dërgo Kërkesë të Personalizuar",
      quoteNotice: "Çdo projekt merr një kuotim individual bazuar në kërkesat e klientit.",
      plans: [
        {
          name: "Starter Website",
          price: "nga €399",
          period: "njëherësh",
          desc: "Ideale për fillimin profesional të bizneseve të vogla dhe profesionistëve.",
          features: [
            "Uebsajt modern 1-faqësh (Landing page)",
            "I optimizuar për celular dhe tablet (Responsive)",
            "Formular kontakti & integrim WhatsApp",
            "Optimizim bazë SEO",
            "Kohë të shpejta ngarkimi",
            "Dorëzimi brenda pak ditësh"
          ]
        },
        {
          name: "Business Website",
          price: "nga €899",
          period: "njëherësh",
          desc: "Zgjidhja gjithëpërfshirëse për kompani të vendosura dhe agjenci.",
          features: [
            "Deri në 6 nënfaqe të personalizuara",
            "Dizajn modern UI/UX",
            "Shumëgjuhësi sipas kërkesës",
            "Formularë kontakti & kërkesash",
            "Optimizim i avancuar SEO",
            "Zbatim në përputhje me GDPR"
          ]
        },
        {
          name: "Premium Website",
          price: "nga €1,799",
          period: "njëherësh",
          desc: "Për kërkesat më të larta me funksione të avancuara dhe dizajn të personalizuar.",
          features: [
            "Nënfaqe të pakufizuara",
            "Animacione & veçori të personalizuara",
            "Integrim CMS për vetë-menaxhim",
            "Standarde të avancuara sigurie",
            "Mbështetje prioritare",
            "E optimizuar për performancë maksimale"
          ]
        },
        {
          name: "Booking Systems",
          price: "nga €2,500",
          period: "njëherësh",
          desc: "Platforma të automatizuara rezervimi dhe orari për ofruesit e shërbimeve.",
          features: [
            "Sistem i integruar rezervimi",
            "Menaxhim kalendarit & fashave orare",
            "Konfirmime automatike me email",
            "Menaxhim klientësh (CRM)",
            "Integrim pagesash",
            "Rrjedha të personalizuara pune"
          ]
        },
        {
          name: "Custom Software",
          price: "Custom Quote",
          period: "sipas vëllimit",
          desc: "Aplikacione ueb të personalizuara dhe zgjidhje softuerike për procese komplekse.",
          features: [
            "Arkitekturë e personalizuar",
            "Ndërfaqe API & baza të dhënash",
            "Panele speciale admin (Dashboards)",
            "Zgjidhje cloud e shkallëzueshme",
            "Mbështetje personale",
            "Të drejta të plota pronësie mbi kodin"
          ]
        },
        {
          name: "Maintenance",
          price: "nga €49",
          period: "muaj",
          desc: "Operim pa shqetësime, përditësime të rregullta dhe mbështetje teknike.",
          features: [
            "Përditësime të rregullta sigurie",
            "Kopje rezervë automatike",
            "Monitorim uptime",
            "Përshtatje të vogla tekstesh & imazhesh përfshirë",
            "Kanal direkt mbështetjeje",
            "Anulim çdo muaj"
          ]
        }
      ]
    },
    faq: {
      tag: "Pyetje të Shpeshta",
      title: "Pyetje & Përgjigje",
      subtitle: "Gjithçka që duhet të dini rreth bashkëpunimit me Nova AI Studio.",
      list: [
        {
          question: "Si funksionon bashkëpunimi me Nova AI Studio?",
          answer: "Ne fillojmë me një konsultë falas, përcaktojmë me saktësi kërkesat tuaja, ofrojmë një kuotim transparent dhe zhvillojmë projektin tuaj në kohë me teknologjinë më moderne."
        },
        {
          question: "Çfarë teknologjish përdorni?",
          answer: "Ne mbështetemi në teknologji moderne dhe të shkallëzueshme si React, TypeScript, Tailwind CSS, Node.js dhe infrastrukturë të sigurt cloud pa shabllone të vjetruara."
        },
        {
          question: "Sa kohë duhet për të përfunduar një projekt?",
          answer: "Një uebsajt fillestar profesional shpesh është gati brenda pak ditësh. Uebsajtet e plota të biznesit ose sistemet e rezervimit zakonisht kërkojnë 2 deri në 4 javë."
        },
        {
          question: "A janë uebsajtet të optimizuara për Google (SEO)?",
          answer: "Po, çdo uebsajt që zhvillojmë është i optimizuar teknikisht për motorët e kërkimit (SEO) dhe performancë maksimale të ngarkimit."
        },
        {
          question: "A ofroni mirëmbajtje të vazhdueshme?",
          answer: "Po, me paketën tonë të mirëmbajtjes duke filluar nga 49 €/muaj, ne sigurojmë përditësime të rregullta, kopje rezervë, siguri dhe mbështetje direkte."
        }
      ]
    },
    estimator: {
      tag: "Kalkulatori i Projekteve",
      title: "Llogarit Kërkesat e Projektit",
      subtitle: "Zgjidhni modulet e dëshiruara dhe merrni një përmbledhje të strukturuar.",
      typeLabel: "Lloji i Projektit",
      featuresLabel: "Modulet & Veçoritë e Dëshiruara",
      budgetLabel: "Buxheti i Përafërt",
      descLabel: "Përshkrimi i Projektit",
      submit: "Kërko Ofertë",
      analyzing: "Duke llogaritur kërkesat...",
      resultTitle: "Përmbledhja e Projektit Tuaj",
      duration: "Koha e Vlerësuar:",
      package: "Paketa e Rekomanduar:",
      price: "Çmimi Referencë:",
      nextSteps: "Hapat e Ardhshëm:",
      resultBadge: "Llogaritja",
      placeholderDesc: "Ju lutemi zgjidhni kërkesat tuaja në të majtë për të marrë një përmbledhje."
    },
    contact: {
      tag: "Kontakt & Konsultim",
      title: "Flisni me Ne",
      subtitle: "Keni pyetje apo një projekt konkret? Na shkruani direkt.",
      hqDesc: "Ne punojmë ngushtë me klientët tanë. Na kontaktoni për një konsultë pa angazhim dhe transparente.",
      name: "Emri / Biznesi Juaj",
      company: "Emri i kompanisë (opsionale)",
      email: "Adresa e Email-it",
      phone: "Numri i Telefonit",
      service: "Shërbimi i Dëshiruar",
      budget: "Buxheti i Përafërt",
      message: "Mesazhi Juaj",
      privacyConsent: "Pajtohem me përpunimin e të dhënave të mia në përputhje me politikën e privatësisë.",
      submit: "Dërgo Mesazhin",
      successTitle: "Mesazhi u Dërgua me Sukses!",
      success: "Faleminderit për kërkesën tuaj. E kemi marrë mesazhin tuaj dhe do t'ju kontaktojmë shpejt në info@novaaistudio.de.",
      whatsappText: "Ose na kontaktoni direkt përmes WhatsApp",
      bookTitle: "Rezervo Konsultim",
      bookDesc: "Zgjidhni një kohë të përshtatshme për një bisedë pa angazhim me ekipin tonë.",
      bookConsultation: "Cakto Takim"
    },
    admin: {
      title: "Nova AI Studio - Paneli Admin",
      subtitle: "Menaxhimi i projekteve, drejtuesve dhe të dhënave të agjencisë",
      tabOverview: "Përmbledhje",
      tabProjects: "Projektet",
      tabLeads: "Kërkesat & Leads",
      tabInvoices: "Faturat",
      addProject: "+ Projekt i Ri",
      totalRevenue: "Vëllimi i Projekteve",
      activeLeads: "Kërkesa të Hapura",
      completedProjects: "Projektet Totale",
      clientSatisfaction: "Cilësia e Shërbimit"
    },
    footer: {
      rights: "© 2026 Nova AI Studio. Të gjitha të drejtat e rezervuara.",
      privacy: "Politika e Privatësisë",
      imprint: "Imprinti",
      terms: "Kushtet"
    },
    cookie: {
      title: "Cilësimet e Cookie & Privatësia",
      desc: "Ne përdorim cookies dhe mjete analitike për të garantuar dhe optimizuar funksionalitetin e uebsajtit tonë.",
      acceptAll: "Prano të Gjitha",
      acceptEssential: "Vetëm Esenciale",
      privacyLink: "Privatësia"
    },
    booking: {
      title: "Cakto Takim për Konsultim",
      subtitle: "Zgjidhni kohën tuaj të preferuar për një njohje të shkurtër.",
      step1: "Data & Ora",
      step2: "Të Dhënat Tuaja",
      dateLabel: "Zgjidh Datën",
      timeLabel: "Zgjidh Orën",
      serviceLabel: "Fusha Tematike",
      name: "Emri i Plotë",
      email: "Adresa e Email-it",
      phone: "Numri i Telefonit",
      back: "Kthehu",
      next: "Vazhdo",
      confirm: "Konfirmo Rezervimin",
      successTitle: "Takimi u Rezervua me Sukses!",
      successDesc: "Faleminderit! Ju kemi dërguar detajet e takimit me email.",
      close: "Mbyll"
    },
    legal: {
      imprint: {
        title: "Imprinti",
        subtitle: "Informacioni sipas § 5 TMG",
        company: "Nova AI Studio GmbH",
        address: "Gjermani",
        rep: "Përfaqësuar nga: Menaxhmenti",
        contact: "Kontakt: Email: info@novaaistudio.de | Telefon: +49 (0) 160 2094764",
        vat: "ID e TVSH-së: DE348291024"
      },
      privacy: {
        title: "Politika e Privatësisë (GDPR)",
        p1: "Ne e marrim shumë seriozisht mbrojtjen e të dhënave tuaja personale. Përdorimi i uebsajtit tonë është i mundur pa dhënë të dhëna personale.",
        p2: "Për aq sa të dhënat personale mblidhen në faqet tona, kjo bëhet gjithmonë mbi baza vullnetare.",
        p3: "Të dhënat tuaja nuk do t'i kalojnë palëve të treta pa pëlqimin tuaj të shprehur."
      },
      terms: {
        title: "Kushtet e Shërbimit",
        p1: "1. Fusha e Zbatimit: Këto kushte zbatohen ekskluzivisht për të gjitha kontratat midis Nova AI Studio dhe klientëve tanë.",
        p2: "2. Fusha e Shërbimeve: Ne krijojmë aplikacione ueb të personalizuara dhe shërbime softuerike.",
        p3: "3. Garancia: Ne garantojmë ekzekutim profesional sipas standardeve aktuale."
      }
    },
    cta: {
      consultation: "Kërko Konsultim Falas",
      quote: "Kërko Ofertë",
      startProject: "Fillo Projektin",
      contactUs: "Na Kontaktoni"
    }
  },
  it: {
    nav: {
      home: "Home",
      about: "Chi Siamo",
      services: "Servizi",
      portfolio: "Portfolio",
      pricing: "Prezzi",
      faq: "FAQ",
      contact: "Contatti",
      admin: "Admin",
      bookCall: "Prenota"
    },
    hero: {
      badge: "Agenzia Web e IA Professionale per Soluzioni Su Misura",
      title1: "Siti Web Su Misura",
      title2: "& Soluzioni Digitali",
      subtitle: "Sviluppiamo applicazioni web professionali, siti web moderni e sistemi di prenotazione intelligenti per aziende orientate al futuro.",
      ctaPrimary: "Richiedi Consulenza Gratuita",
      ctaSecondary: "Visualizza Portfolio",
      stat1: "Design UI/UX Moderno",
      stat2: "Responsive & Ottimizzato SEO",
      stat3: "Sviluppo Sicuro"
    },
    about: {
      tag: "Su Nova AI Studio",
      title: "Qualità, Trasparenza e Precisione Tecnica",
      desc1: "Nova AI Studio rappresenta un'architettura software pulita e un web design accurato.",
      desc2: "Dalla concezione iniziale fino alla gestione a lungo termine, ti supportiamo come partner affidabile.",
      item1: "100% Realizzato su misura per le tue esigenze",
      item2: "Tempi di caricamento ottimizzati e codice pulito",
      item3: "Implementazione sicura e conforme al GDPR",
      item4: "Supporto personale e comunicazione trasparente",
      standardLabel: "Standard di Agenzia",
      valueLabel: "Esecuzione Personalizzata",
      eliteBadge: "Professional"
    },
    services: {
      tag: "I Nostri Servizi",
      title: "Soluzioni Digitali Professionali",
      subtitle: "Tutto da un'unica fonte – dal sito web aziendale moderno al sistema di prenotazione personalizzato.",
      inquiryBtn: "Avvia Progetto",
      list: [
        { title: "Siti Web Aziendali", desc: "Siti web moderni ad alte prestazioni con React & Tailwind CSS.", icon: "Globe" },
        { title: "E-Commerce", desc: "Negozi online professionali con pagamenti sicuri.", icon: "ShoppingBag" },
        { title: "Sistemi di Prenotazione", desc: "Piattaforme di prenotazione personalizzate con calendario.", icon: "Calendar" },
        { title: "Integrazioni IA", desc: "Integrazioni IA pratiche e assistenti intelligenti.", icon: "Bot" },
        { title: "Sistemi CRM", desc: "Dashboard chiare per la gestione clienti e lead.", icon: "Users" },
        { title: "Automazione Aziendale", desc: "Connessione di API e strumenti per automatizzare i flussi.", icon: "Zap" },
        { title: "SEO", desc: "Ottimizzazione tecnica per i motori di ricerca (SEO).", icon: "TrendingUp" },
        { title: "Manutenzione Sito", desc: "Operatività affidabile, aggiornamenti e backup.", icon: "ShieldCheck" }
      ]
    },
    portfolio: {
      tag: "Referenze & Progetti",
      title: "I Nostri Progetti di Riferimento",
      subtitle: "Scopri i progetti reali dei clienti e la nostra filosofia.",
      featuredBadge: "Referenza Cliente Reale",
      conceptBadge: "Prossima Storia di Successo",
      viewProject: "Dettagli Progetto",
      visitSite: "Visita Live",
      devTimeUnit: "Tempo di Sviluppo:",
      clientLabel: "Cliente:",
      kpiTitle: "Dettagli Progetto & Tecnologie:",
      durationLabel: "Periodo di Implementazione:",
      close: "Chiudi",
      openLive: "Apri Anteprima Live"
    },
    projectsList: [
      {
        id: "brija",
        title: "BRIJA Autonoleggio",
        category: "Autonoleggio & Flotta",
        description: "Modern vehicle rental platform with real-time availability, digital check-in, booking management and multilingual support.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
        client: "BRIJA Rent a Car GmbH",
        duration: "3 Settimane",
        results: "+340% Prenotazioni online, caricamento < 0.8s, 100% conforme GDPR",
        featured: true,
        url: "https://nova-ai-workspace-640118299430.europe-west2.run.app",
        tags: ["React", "TypeScript", "Booking System", "Tailwind CSS", "SEO"]
      },
      {
        id: "nexora-ai",
        title: "Nexora AI",
        category: "IA & Automazione Enterprise",
        description: "AI-powered business automation platform including CRM, client portal, quotation management, project management and workflow automation.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        client: "Nova AI Studio",
        duration: "2 Settimane",
        results: "Automazione completa dei processi clienti e progetti",
        featured: true,
        url: "https://nexora-ai-48.ai.studio",
        tags: ["AI Platform", "CRM", "React", "Node.js", "Enterprise"]
      },
      {
        id: "nexa-ai",
        title: "Nexa AI – SaaS IA per Artigianato & Aziende",
        category: "IA & Operazioni Aziendali",
        description: "Nexa AI è una piattaforma SaaS all'avanguardia potenziata dall'intelligenza artificiale, appositamente progettata per aziende artigianali e PMI.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        client: "Nova AI Studio",
        duration: "2 Settimane",
        results: "-70% sforzo amministrativo, 100% processo digitale",
        featured: true,
        url: "https://nexa-640118299430.europe-west2.run.app",
        tags: ["React", "TypeScript", "Automazione IA", "SaaS", "Artigianato"]
      }
    ],
    pricing: {
      tag: "Investimento Trasparente",
      title: "Prezzi Iniziali & Pacchetti Realistici",
      subtitle: "Condizioni chiare per il tuo successo digitale.",
      popular: "Consigliato",
      chooseBtn: "Richiedi Preventivo",
      customTitle: "Soluzione Enterprise Personalizzata",
      customDesc: "Hai esigenze speciali o interfacce complesse?",
      customBtn: "Invia Richiesta",
      quoteNotice: "Ogni progetto riceve un preventivo individuale.",
      plans: [
        { name: "Starter Website", price: "da €399", period: "una tantum", desc: "Ideale per piccole imprese.", features: ["Sito 1 pagina", "Responsive", "Modulo contatti", "SEO base"] },
        { name: "Business Website", price: "da €899", period: "una tantum", desc: "Per aziende consolidate.", features: ["Fino a 6 sottopagine", "UI/UX moderno", "Multilingua", "Conforme GDPR"] },
        { name: "Premium Website", price: "da €1,799", period: "una tantum", desc: "Per massime esigenze.", features: ["Sottopagine illimitate", "Animazioni custom", "Integrazione CMS", "Supporto prioritario"] },
        { name: "Booking Systems", price: "da €2,500", period: "una tantum", desc: "Piattaforme di prenotazione.", features: ["Sistema prenotazione", "Calendario", "Email automatiche", "CRM"] },
        { name: "Custom Software", price: "Preventivo", period: "su misura", desc: "Applicazioni web su misura.", features: ["Architettura custom", "API & Database", "Dashboard Admin"] },
        { name: "Maintenance", price: "da €49", period: "mese", desc: "Operatività senza pensieri.", features: ["Aggiornamenti sicurezza", "Backup", "Monitoraggio"] }
      ]
    },
    faq: {
      tag: "Domande Frequenti",
      title: "Domande & Risposte",
      subtitle: "Tutto ciò che devi sapere sulla collaborazione con Nova AI Studio.",
      list: [
        { question: "Come funziona la collaborazione?", answer: "Iniziamo con una consulenza gratuita e sviluppiamo il progetto con tecnologia all'avanguardia." },
        { question: "Quali tecnologie utilizzate?", answer: "Utilizziamo React, TypeScript, Tailwind CSS, Node.js e cloud sicuro." },
        { question: "Quanto tempo richiede un progetto?", answer: "Un sito starter è pronto in pochi giorni. I sistemi di prenotazione richiedono 2-4 settimane." },
        { question: "I siti sono ottimizzati per Google (SEO)?", answer: "Sì, ogni sito è tecnicamente ottimizzato per i motori di ricerca." },
        { question: "Offrite manutenzione continua?", answer: "Sì, con il nostro pacchetto a partire da 49 €/mese." }
      ]
    },
    estimator: {
      tag: "Preventivatore",
      title: "Calcola Requisiti Progetto",
      subtitle: "Seleziona i moduli desiderati.",
      typeLabel: "Tipo Progetto",
      featuresLabel: "Moduli & Funzionalità",
      budgetLabel: "Budget Approssimativo",
      descLabel: "Descrizione Progetto",
      submit: "Richiedi Preventivo",
      analyzing: "Calcolando requisiti...",
      resultTitle: "Riepilogo Progetto",
      duration: "Tempistica Stimata:",
      package: "Pacchetto Consigliato:",
      price: "Prezzo Indicativo:",
      nextSteps: "Prossimi Passi:",
      resultBadge: "Calcolo",
      placeholderDesc: "Seleziona i requisiti a sinistra per visualizzare il riepilogo."
    },
    contact: {
      tag: "Contatti & Consulenza",
      title: "Parla Con Noi",
      subtitle: "Hai domande o un progetto specifico? Scrivici direttamente.",
      hqDesc: "Lavoriamo a stretto contatto con i nostri clienti.",
      name: "Il tuo Nome / Azienda",
      company: "Nome Azienda (opzionale)",
      email: "Indirizzo Email",
      phone: "Numero di Telefono",
      service: "Servizio Desiderato",
      budget: "Budget Approssimativo",
      message: "Il tuo Messaggio",
      privacyConsent: "Accetto il trattamento dei dati personali.",
      submit: "Invia Messaggio",
      successTitle: "Messaggio Inviato con Successo!",
      success: "Grazie per la richiesta. Ti risponderemo tempestivamente a info@novaaistudio.de.",
      whatsappText: "O contattaci direttamente via WhatsApp",
      bookTitle: "Prenota Consulenza",
      bookDesc: "Scegli un orario adatto.",
      bookConsultation: "Pianifica Appuntamento"
    },
    admin: {
      title: "Nova AI Studio - Dashboard Admin",
      subtitle: "Gestione progetti, lead e dati agenzia",
      tabOverview: "Panoramica",
      tabProjects: "Progetti",
      tabLeads: "Lead & Richieste",
      tabCustomers: "Clienti",
      tabQuotes: "Preventivi",
      tabInvoices: "Fatture",
      tabTasks: "Attività",
      tabAppointments: "Appuntamenti",
      tabContent: "Contenuti",
      tabEmails: "Email",
      addProject: "+ Nuovo Progetto",
      totalRevenue: "Volume Progetti",
      activeLeads: "Richieste Aperte",
      completedProjects: "Progetti Totali",
      clientSatisfaction: "Qualità Servizio",
      returnToWebsite: "Torna al Sito"
    },
    clientPortal: {
      portalTitle: "Nova Client Portal",
      subtitle: "Login sicuro",
      loginTitle: "Accesso Portale",
      emailLabel: "Email",
      passwordLabel: "Password",
      loginBtn: "Accedi",
      logoutBtn: "Esci",
      tabs: { dashboard: "Dashboard", projects: "Progetti", quotes: "Preventivi", invoices: "Fatture", tickets: "Supporto", files: "File" }
    },
    footer: {
      rights: "© 2026 Nova AI Studio. Tutti i diritti riservati.",
      privacy: "Privacy Policy",
      imprint: "Note Legali",
      terms: "Termini"
    },
    cookie: {
      title: "Impostazioni Cookie & Privacy",
      desc: "Utilizziamo i cookie per ottimizzare la funzionalità del sito.",
      acceptAll: "Accetta Tutti",
      acceptEssential: "Solo Essenziali",
      privacyLink: "Privacy"
    },
    booking: {
      title: "Prenota Appuntamento",
      subtitle: "Scegli il tuo orario preferito.",
      step1: "Data & Ora",
      step2: "Contatti",
      dateLabel: "Data",
      timeLabel: "Ora",
      serviceLabel: "Area",
      name: "Nome",
      email: "Email",
      phone: "Telefono",
      back: "Indietro",
      next: "Avanti",
      confirm: "Conferma",
      successTitle: "Prenotato con Successo!",
      successDesc: "Dettagli inviati via email.",
      close: "Chiudi"
    },
    legal: {
      imprint: { title: "Note Legali", subtitle: "TMG", company: "Nova AI Studio GmbH", address: "Germania", rep: "Direzione", contact: "Email: info@novaaistudio.de", vat: "P.IVA: DE348291024" },
      privacy: { title: "Privacy", p1: "Protezione dati.", p2: "Raccolta volontaria.", p3: "Nessuna cessione a terzi." },
      terms: { title: "Termini", p1: "1. Ambito.", p2: "2. Servizi.", p3: "3. Garanzia." }
    },
    cta: {
      consultation: "Richiedi Consulenza Gratuita",
      quote: "Preventivo",
      startProject: "Avvia Progetto",
      contactUs: "Contattaci"
    }
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À Propos",
      services: "Services",
      portfolio: "Portfolio",
      pricing: "Tarifs",
      faq: "FAQ",
      contact: "Contact",
      admin: "Admin",
      bookCall: "Réserver"
    },
    hero: {
      badge: "Agence Web & IA Professionnelle",
      title1: "Sites Web Sur Mesure",
      title2: "& Solutions Numériques",
      subtitle: "Nous développons des applications web professionnelles et des sites modernes.",
      ctaPrimary: "Demander une Consultation",
      ctaSecondary: "Voir Portfolio",
      stat1: "Design UI/UX Moderne",
      stat2: "Responsive & SEO",
      stat3: "Sécurisé"
    },
    about: {
      tag: "À Propos",
      title: "Qualité & Précision Technique",
      desc1: "Nova AI Studio est synonyme d'architecture logicielle propre.",
      desc2: "Nous vous accompagnons en tant que partenaire de confiance.",
      item1: "100% Sur mesure",
      item2: "Temps de chargement optimisés",
      item3: "Conforme RGPD",
      item4: "Support personnel",
      standardLabel: "Standard Agence",
      valueLabel: "Exécution Personnalisée",
      eliteBadge: "Professional"
    },
    services: {
      tag: "Nos Services",
      title: "Solutions Numériques",
      subtitle: "Tout en un pour votre entreprise.",
      inquiryBtn: "Démarrer",
      list: [
        { title: "Sites Web", desc: "Sites web modernes avec React & Tailwind.", icon: "Globe" },
        { title: "E-Commerce", desc: "Boutiques en ligne sécurisées.", icon: "ShoppingBag" },
        { title: "Réservation", desc: "Systèmes de réservation sur mesure.", icon: "Calendar" },
        { title: "IA", desc: "Intégrations IA pratiques.", icon: "Bot" },
        { title: "CRM", desc: "Tableaux de bord clients.", icon: "Users" },
        { title: "Automatisation", desc: "Connexion d'API et flux.", icon: "Zap" },
        { title: "SEO", desc: "Optimisation pour moteurs de recherche.", icon: "TrendingUp" },
        { title: "Maintenance", desc: "Exploitation fiable et sécurité.", icon: "ShieldCheck" }
      ]
    },
    portfolio: {
      tag: "Références",
      title: "Projets de Référence",
      subtitle: "Découvrez nos projets clients réels.",
      featuredBadge: "Référence Client",
      conceptBadge: "Succès",
      viewProject: "Détails",
      visitSite: "Voir Live",
      devTimeUnit: "Temps :",
      clientLabel: "Client :",
      kpiTitle: "Détails & Technologies :",
      durationLabel: "Durée :",
      close: "Fermer",
      openLive: "Aperçu Live"
    },
    projectsList: [
      {
        id: "brija",
        title: "BRIJA Autonoleggio",
        category: "Location de Voitures",
        description: "Modern vehicle rental platform with real-time availability, digital check-in, booking management and multilingual support.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
        client: "BRIJA Rent a Car GmbH",
        duration: "3 Semaines",
        results: "+340% Réservations, 100% RGPD",
        featured: true,
        url: "https://nova-ai-workspace-640118299430.europe-west2.run.app",
        tags: ["React", "TypeScript", "Booking System", "Tailwind CSS", "SEO"]
      },
      {
        id: "nexora-ai",
        title: "Nexora AI",
        category: "IA & Enterprise",
        description: "AI-powered business automation platform including CRM, client portal, quotation management, project management and workflow automation.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        client: "Nova AI Studio",
        duration: "2 Semaines",
        results: "Automatisation complète",
        featured: true,
        url: "https://nexora-ai-48.ai.studio",
        tags: ["AI Platform", "CRM", "React", "Node.js", "Enterprise"]
      },
      {
        id: "nexa-ai",
        title: "Nexa AI – SaaS IA",
        category: "IA",
        description: "Plateforme SaaS propulsée par l'IA pour artisans et PME.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        client: "Nova AI Studio",
        duration: "2 Semaines",
        results: "-70% admin",
        featured: true,
        url: "https://nexa-640118299430.europe-west2.run.app",
        tags: ["React", "TypeScript", "IA", "SaaS"]
      }
    ],
    pricing: {
      tag: "Tarifs",
      title: "Prix & Forfaits",
      subtitle: "Conditions claires.",
      popular: "Recommandé",
      chooseBtn: "Devis",
      customTitle: "Sur Mesure",
      customDesc: "Besoins spécifiques ?",
      customBtn: "Demande",
      quoteNotice: "Devis individuel.",
      plans: [
        { name: "Starter Website", price: "dès 399 €", period: "forfait", desc: "Idéal pour débuter.", features: ["Site 1 page", "Responsive", "Contact", "SEO"] },
        { name: "Business Website", price: "dès 899 €", period: "forfait", desc: "Pour entreprises.", features: ["6 sous-pages", "UI/UX", "Multilingue", "RGPD"] },
        { name: "Premium Website", price: "dès 1 799 €", period: "forfait", desc: "Hautes exigences.", features: ["Illimité", "Animations", "CMS", "Support"] },
        { name: "Booking Systems", price: "dès 2 500 €", period: "forfait", desc: "Réservations.", features: ["Réservation", "Calendrier", "Emails", "CRM"] },
        { name: "Custom Software", price: "Sur Devis", period: "sur mesure", desc: "Apps web.", features: ["Custom", "API", "Admin"] },
        { name: "Maintenance", price: "dès 49 €", period: "mois", desc: "Sécurité.", features: ["Mises à jour", "Sauvegardes", "Monitoring"] }
      ]
    },
    faq: {
      tag: "FAQ",
      title: "Questions & Réponses",
      subtitle: "Tout savoir sur notre collaboration.",
      list: [
        { question: "Comment ça marche ?", answer: "Consultation gratuite et développement rapide." },
        { question: "Quelles technologies ?", answer: "React, TypeScript, Tailwind, Node.js." },
        { question: "Combien de temps ?", answer: "2 à 4 semaines." },
        { question: "SEO inclus ?", answer: "Oui, optimisation technique complète." },
        { question: "Maintenance ?", answer: "Oui, dès 49 €/mois." }
      ]
    },
    estimator: {
      tag: "Estimateur",
      title: "Calculer le Projet",
      subtitle: "Sélectionnez vos modules.",
      typeLabel: "Type",
      featuresLabel: "Fonctionnalités",
      budgetLabel: "Budget",
      descLabel: "Description",
      submit: "Obtenir un Devis",
      analyzing: "Calcul...",
      resultTitle: "Résumé",
      duration: "Délai :",
      package: "Forfait :",
      price: "Prix :",
      nextSteps: "Étapes :",
      resultBadge: "Calcul",
      placeholderDesc: "Sélectionnez vos exigences."
    },
    contact: {
      tag: "Contact",
      title: "Contactez-Nous",
      subtitle: "Écrivez-nous directement.",
      hqDesc: "Proche de nos clients.",
      name: "Nom",
      company: "Entreprise",
      email: "E-mail",
      phone: "Téléphone",
      service: "Service",
      budget: "Budget",
      message: "Message",
      privacyConsent: "J'accepte la politique de confidentialité.",
      submit: "Envoyer",
      successTitle: "Envoyé !",
      success: "Merci, nous vous répondrons à info@novaaistudio.de.",
      whatsappText: "WhatsApp",
      bookTitle: "Réserver",
      bookDesc: "Choisissez un horaire.",
      bookConsultation: "Planifier"
    },
    admin: {
      title: "Admin",
      subtitle: "Gestion",
      tabOverview: "Vue d'ensemble",
      tabProjects: "Projets",
      tabLeads: "Leads",
      tabCustomers: "Clients",
      tabQuotes: "Devis",
      tabInvoices: "Factures",
      tabTasks: "Tâches",
      tabAppointments: "Rendez-vous",
      tabContent: "Contenu",
      tabEmails: "E-mails",
      addProject: "+ Projet",
      totalRevenue: "Volume",
      activeLeads: "Leads",
      completedProjects: "Total",
      clientSatisfaction: "Qualité",
      returnToWebsite: "Retour"
    },
    clientPortal: {
      portalTitle: "Client Portal",
      subtitle: "Portail",
      loginTitle: "Connexion",
      emailLabel: "E-mail",
      passwordLabel: "Mot de passe",
      loginBtn: "Entrer",
      logoutBtn: "Sortir",
      tabs: { dashboard: "Dashboard", projects: "Projets", quotes: "Devis", invoices: "Factures", tickets: "Support", files: "Fichiers" }
    },
    footer: {
      rights: "© 2026 Nova AI Studio.",
      privacy: "Confidentialité",
      imprint: "Mentions",
      terms: "Conditions"
    },
    cookie: {
      title: "Cookies",
      desc: "Nous utilisons des cookies.",
      acceptAll: "Tout accepter",
      acceptEssential: "Essentiels",
      privacyLink: "Confidentialité"
    },
    booking: {
      title: "Réserver",
      subtitle: "Choisissez",
      step1: "Date",
      step2: "Contact",
      dateLabel: "Date",
      timeLabel: "Heure",
      serviceLabel: "Service",
      name: "Nom",
      email: "E-mail",
      phone: "Téléphone",
      back: "Retour",
      next: "Suivant",
      confirm: "Confirmer",
      successTitle: "Réservé !",
      successDesc: "Détails envoyés.",
      close: "Fermer"
    },
    legal: {
      imprint: { title: "Mentions", subtitle: "TMG", company: "Nova AI Studio GmbH", address: "Allemagne", rep: "Direction", contact: "Email: info@novaaistudio.de", vat: "TVA" },
      privacy: { title: "Confidentialité", p1: "Protection.", p2: "Volontaire.", p3: "Pas de tiers." },
      terms: { title: "Conditions", p1: "1.", p2: "2.", p3: "3." }
    },
    cta: {
      consultation: "Consultation Gratuite",
      quote: "Devis",
      startProject: "Démarrer",
      contactUs: "Contact"
    }
  },
  es: {
    nav: {
      home: "Inicio",
      about: "Nosotros",
      services: "Servicios",
      portfolio: "Portafolio",
      pricing: "Precios",
      faq: "FAQ",
      contact: "Contacto",
      admin: "Admin",
      bookCall: "Reservar"
    },
    hero: {
      badge: "Agencia Web y de IA",
      title1: "Sitios Web a Medida",
      title2: "& Soluciones Digitales",
      subtitle: "Desarrollamos aplicaciones web profesionales y sitios modernos.",
      ctaPrimary: "Solicitar Consulta",
      ctaSecondary: "Ver Portafolio",
      stat1: "Diseño UI/UX Moderno",
      stat2: "Responsive & SEO",
      stat3: "Seguro"
    },
    about: {
      tag: "Nosotros",
      title: "Calidad y Precisión Técnica",
      desc1: "Nova AI Studio representa arquitectura de software limpia.",
      desc2: "Le apoyamos como socio de confianza.",
      item1: "100% A medida",
      item2: "Tiempos de carga optimizados",
      item3: "Cumple RGPD",
      item4: "Soporte personal",
      standardLabel: "Estándar Agencia",
      valueLabel: "Ejecución Personalizada",
      eliteBadge: "Professional"
    },
    services: {
      tag: "Servicios",
      title: "Soluciones Digitales",
      subtitle: "Todo en uno para su empresa.",
      inquiryBtn: "Iniciar",
      list: [
        { title: "Sitios Web", desc: "Sitios web modernos con React & Tailwind.", icon: "Globe" },
        { title: "E-Commerce", desc: "Tiendas online seguras.", icon: "ShoppingBag" },
        { title: "Reservas", desc: "Sistemas de reservas personalizados.", icon: "Calendar" },
        { title: "IA", desc: "Integraciones prácticas de IA.", icon: "Bot" },
        { title: "CRM", desc: "Paneles de clientes.", icon: "Users" },
        { title: "Automatización", desc: "Conexión de APIs.", icon: "Zap" },
        { title: "SEO", desc: "Optimización para motores de búsqueda.", icon: "TrendingUp" },
        { title: "Mantenimiento", desc: "Operación fiable y seguridad.", icon: "ShieldCheck" }
      ]
    },
    portfolio: {
      tag: "Referencias",
      title: "Proyectos de Referencia",
      subtitle: "Descubra nuestros proyectos reales.",
      featuredBadge: "Referencia",
      conceptBadge: "Éxito",
      viewProject: "Detalles",
      visitSite: "Ver en Vivo",
      devTimeUnit: "Tiempo:",
      clientLabel: "Cliente:",
      kpiTitle: "Detalles & Tecnologías:",
      durationLabel: "Duración:",
      close: "Cerrar",
      openLive: "Vista Previa"
    },
    projectsList: [
      {
        id: "brija",
        title: "BRIJA Autonoleggio",
        category: "Alquiler de Coches",
        description: "Modern vehicle rental platform with real-time availability, digital check-in, booking management and multilingual support.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
        client: "BRIJA Rent a Car GmbH",
        duration: "3 Semanas",
        results: "+340% Reservas, 100% RGPD",
        featured: true,
        url: "https://nova-ai-workspace-640118299430.europe-west2.run.app",
        tags: ["React", "TypeScript", "Booking System", "Tailwind CSS", "SEO"]
      },
      {
        id: "nexora-ai",
        title: "Nexora AI",
        category: "IA & Enterprise",
        description: "AI-powered business automation platform including CRM, client portal, quotation management, project management and workflow automation.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        client: "Nova AI Studio",
        duration: "2 Semanas",
        results: "Automatización completa",
        featured: true,
        url: "https://nexora-ai-48.ai.studio",
        tags: ["AI Platform", "CRM", "React", "Node.js", "Enterprise"]
      },
      {
        id: "nexa-ai",
        title: "Nexa AI – SaaS IA",
        category: "IA",
        description: "Plataforma SaaS con IA para oficios y PYMES.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        client: "Nova AI Studio",
        duration: "2 Semanas",
        results: "-70% admin",
        featured: true,
        url: "https://nexa-640118299430.europe-west2.run.app",
        tags: ["React", "TypeScript", "IA", "SaaS"]
      }
    ],
    pricing: {
      tag: "Precios",
      title: "Precios y Paquetes",
      subtitle: "Condiciones claras.",
      popular: "Recomendado",
      chooseBtn: "Presupuesto",
      customTitle: "A Medida",
      customDesc: "¿Requisitos especiales?",
      customBtn: "Consulta",
      quoteNotice: "Presupuesto individual.",
      plans: [
        { name: "Starter Website", price: "desde 399 €", period: "único", desc: "Ideal para iniciar.", features: ["Sitio 1 página", "Responsive", "Contacto", "SEO"] },
        { name: "Business Website", price: "desde 899 €", period: "único", desc: "Para empresas.", features: ["6 subpáginas", "UI/UX", "Multilingüe", "RGPD"] },
        { name: "Premium Website", price: "desde 1,799 €", period: "único", desc: "Altas exigencias.", features: ["Ilimitado", "Animaciones", "CMS", "Soporte"] },
        { name: "Booking Systems", price: "desde 2,500 €", period: "único", desc: "Reservas.", features: ["Reservas", "Calendario", "Correos", "CRM"] },
        { name: "Custom Software", price: "Presupuesto", period: "a medida", desc: "Apps web.", features: ["Custom", "API", "Admin"] },
        { name: "Maintenance", price: "desde 49 €", period: "mes", desc: "Seguridad.", features: ["Actualizaciones", "Copias", "Monitoreo"] }
      ]
    },
    faq: {
      tag: "FAQ",
      title: "Preguntas y Respuestas",
      subtitle: "Todo sobre nuestra colaboración.",
      list: [
        { question: "¿Cómo funciona?", answer: "Consulta gratuita y desarrollo rápido." },
        { question: "¿Qué tecnologías?", answer: "React, TypeScript, Tailwind, Node.js." },
        { question: "¿Cuánto tiempo?", answer: "2 a 4 semanas." },
        { question: "¿SEO incluido?", answer: "Sí, optimización técnica completa." },
        { question: "¿Mantenimiento?", answer: "Sí, desde 49 €/mes." }
      ]
    },
    estimator: {
      tag: "Estimador",
      title: "Calcular Proyecto",
      subtitle: "Seleccione módulos.",
      typeLabel: "Tipo",
      featuresLabel: "Funcionalidades",
      budgetLabel: "Presupuesto",
      descLabel: "Descripción",
      submit: "Obtener Presupuesto",
      analyzing: "Calculando...",
      resultTitle: "Resumen",
      duration: "Plazo:",
      package: "Paquete:",
      price: "Precio:",
      nextSteps: "Pasos:",
      resultBadge: "Cálculo",
      placeholderDesc: "Seleccione requisitos."
    },
    contact: {
      tag: "Contacto",
      title: "Contáctenos",
      subtitle: "Escríbanos directamente.",
      hqDesc: "Cerca de nuestros clientes.",
      name: "Nombre",
      company: "Empresa",
      email: "Correo",
      phone: "Teléfono",
      service: "Servicio",
      budget: "Presupuesto",
      message: "Mensaje",
      privacyConsent: "Acepto la política de privacidad.",
      submit: "Enviar",
      successTitle: "¡Enviado!",
      success: "Gracias, le responderemos a info@novaaistudio.de.",
      whatsappText: "WhatsApp",
      bookTitle: "Reservar",
      bookDesc: "Elija horario.",
      bookConsultation: "Programar"
    },
    admin: {
      title: "Admin",
      subtitle: "Gestión",
      tabOverview: "Resumen",
      tabProjects: "Proyectos",
      tabLeads: "Leads",
      tabCustomers: "Clientes",
      tabQuotes: "Presupuestos",
      tabInvoices: "Factures",
      tabTasks: "Tareas",
      tabAppointments: "Citas",
      tabContent: "Contenido",
      tabEmails: "Correos",
      addProject: "+ Proyecto",
      totalRevenue: "Volumen",
      activeLeads: "Leads",
      completedProjects: "Total",
      clientSatisfaction: "Calidad",
      returnToWebsite: "Volver"
    },
    clientPortal: {
      portalTitle: "Client Portal",
      subtitle: "Portal",
      loginTitle: "Acceso",
      emailLabel: "Correo",
      passwordLabel: "Contraseña",
      loginBtn: "Entrar",
      logoutBtn: "Salir",
      tabs: { dashboard: "Dashboard", projects: "Proyectos", quotes: "Presupuestos", invoices: "Facturas", tickets: "Soporte", files: "Archivos" }
    },
    footer: {
      rights: "© 2026 Nova AI Studio.",
      privacy: "Privacidad",
      imprint: "Aviso Legal",
      terms: "Términos"
    },
    cookie: {
      title: "Cookies",
      desc: "Utilizamos cookies.",
      acceptAll: "Aceptar todas",
      acceptEssential: "Esenciales",
      privacyLink: "Privacidad"
    },
    booking: {
      title: "Reservar",
      subtitle: "Elija",
      step1: "Fecha",
      step2: "Contacto",
      dateLabel: "Fecha",
      timeLabel: "Hora",
      serviceLabel: "Servicio",
      name: "Nombre",
      email: "Correo",
      phone: "Teléfono",
      back: "Atrás",
      next: "Siguiente",
      confirm: "Confirmar",
      successTitle: "¡Reservado!",
      successDesc: "Detalles enviados.",
      close: "Cerrar"
    },
    legal: {
      imprint: { title: "Aviso Legal", subtitle: "TMG", company: "Nova AI Studio GmbH", address: "Alemania", rep: "Dirección", contact: "Email: info@novaaistudio.de", vat: "NIF" },
      privacy: { title: "Privacidad", p1: "Protección.", p2: "Voluntario.", p3: "Sin terceros." },
      terms: { title: "Términos", p1: "1.", p2: "2.", p3: "3." }
    },
    cta: {
      consultation: "Consulta Gratuita",
      quote: "Presupuesto",
      startProject: "Iniciar",
      contactUs: "Contacto"
    }
  }

};
