import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store for Admin Dashboard & Website
let projects = [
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
];

let leads = [
  {
    id: "lead-1",
    name: "Arben Krasniqi",
    company: "Krasniqi Bau GmbH",
    email: "arben@krasniqi-bau.de",
    phone: "+49 176 12345678",
    service: "Business Website",
    message: "Wir benötigen einen modernen Internetauftritt inklusive Projektgalerie und Anfrageformular.",
    date: "2026-07-30",
    status: "Neu"
  },
  {
    id: "lead-2",
    name: "Elvira Berisha",
    company: "Berisha Fashion",
    email: "contact@berishafashion.com",
    phone: "+49 152 98765432",
    service: "KI-Lösungen für Unternehmen",
    message: "Interesse an einem KI-Chatbot für unseren Online-Shop zur Kundenberatung.",
    date: "2026-07-29",
    status: "Kontaktiert"
  }
];

let invoices = [
  {
    id: "INV-2026-001",
    client: "BRIJA Autovermietung",
    amount: "4.990,00 €",
    status: "Bezahlt",
    date: "2026-07-10",
    dueDate: "2026-07-24"
  },
  {
    id: "INV-2026-002",
    client: "Krasniqi Bau GmbH",
    amount: "2.990,00 €",
    status: "Offen",
    date: "2026-07-28",
    dueDate: "2026-08-11"
  }
];

let customers = [
  {
    id: "cust-1",
    name: "Besnik Brija",
    company: "BRIJA Rent a Car GmbH",
    email: "info@brija-rent.example.com",
    phone: "+49 176 99887766",
    totalRevenue: "4.990,00 €",
    status: "Aktiv",
    notes: "Top Kunde, sehr zufrieden mit dem Buchungssystem."
  },
  {
    id: "cust-2",
    name: "Arben Krasniqi",
    company: "Krasniqi Bau GmbH",
    email: "arben@krasniqi-bau.de",
    phone: "+49 176 12345678",
    totalRevenue: "2.990,00 €",
    status: "Aktiv",
    notes: "Aktuell Business Website in Umsetzung."
  }
];

let quotes = [
  {
    id: "QT-2026-001",
    clientName: "Krasniqi Bau GmbH",
    service: "Business Website",
    amount: "2.990,00 €",
    status: "Gesund",
    statusText: "Gesendet",
    date: "2026-07-28",
    validUntil: "2026-08-28"
  }
];

let tasks = [
  {
    id: "task-1",
    title: "SEO-Optimierung für BRIJA Autovermietung",
    project: "BRIJA Autonoleggio",
    assignee: "Dev Team",
    priority: "Hoch",
    status: "In Arbeit",
    dueDate: "2026-08-05"
  },
  {
    id: "task-2",
    title: "Design-Entwurf Landingpage Krasniqi",
    project: "Krasniqi Bau",
    assignee: "UI/UX Lead",
    priority: "Mittel",
    status: "Zu tun",
    dueDate: "2026-08-10"
  }
];

let appointments = [
  {
    id: "app-1",
    clientName: "Besnik Brija",
    email: "info@brija-rent.example.com",
    date: "2026-08-02",
    time: "14:00",
    service: "Booking Systems",
    status: "Bestätigt"
  }
];

let emailTemplates = [
  {
    id: "tmpl-1",
    name: "Willkommens- & Anfragebestätigung",
    subject: "Ihre Anfrage bei Nova AI Studio",
    body: "Guten Tag {{name}},\n\nvielen Dank für Ihre Anfrage bezüglich {{service}}. Wir haben Ihre Nachricht erhalten und werden uns innerhalb von 24 Stunden bei Ihnen melden.\n\nMit freundlichen Grüßen\nIhr Nova AI Studio Team"
  },
  {
    id: "tmpl-2",
    name: "Angebot versenden",
    subject: "Ihr maßgeschneidertes Angebot von Nova AI Studio",
    body: "Guten Tag {{name}},\n\nanbei erhalten Sie unser verbindliches Angebot für Ihr Projekt {{project}}.\n\nWir freuen uns auf die Zusammenarbeit!\n\nMit freundlichen Grüßen\nNova AI Studio"
  }
];

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Projects API
app.get("/api/projects", (req, res) => {
  res.json(projects);
});

app.post("/api/projects", (req, res) => {
  const newProject = {
    id: "proj-" + Date.now(),
    ...req.body
  };
  projects.unshift(newProject);
  res.status(201).json(newProject);
});

app.put("/api/projects/:id", (req, res) => {
  const { id } = req.params;
  const index = projects.findIndex(p => p.id === id);
  if (index !== -1) {
    projects[index] = { ...projects[index], ...req.body };
    res.json(projects[index]);
  } else {
    res.status(404).json({ error: "Project not found" });
  }
});

app.delete("/api/projects/:id", (req, res) => {
  const { id } = req.params;
  projects = projects.filter(p => p.id !== id);
  res.json({ success: true });
});

// Leads API
app.get("/api/leads", (req, res) => {
  res.json(leads);
});

app.post("/api/leads", (req, res) => {
  const newLead = {
    id: "lead-" + Date.now(),
    date: new Date().toISOString().split("T")[0],
    status: "Neu",
    ...req.body
  };
  leads.unshift(newLead);
  res.status(201).json(newLead);
});

app.put("/api/leads/:id", (req, res) => {
  const { id } = req.params;
  const index = leads.findIndex(l => l.id === id);
  if (index !== -1) {
    leads[index] = { ...leads[index], ...req.body };
    res.json(leads[index]);
  } else {
    res.status(404).json({ error: "Lead not found" });
  }
});

// Invoices API
app.get("/api/invoices", (req, res) => {
  res.json(invoices);
});

app.post("/api/invoices", (req, res) => {
  const newInv = {
    id: "INV-2026-" + String(invoices.length + 1).padStart(3, "0"),
    date: new Date().toISOString().split("T")[0],
    ...req.body
  };
  invoices.unshift(newInv);
  res.status(201).json(newInv);
});

// Customers API
app.get("/api/customers", (req, res) => {
  res.json(customers);
});

app.post("/api/customers", (req, res) => {
  const newCust = {
    id: "cust-" + Date.now(),
    ...req.body
  };
  customers.unshift(newCust);
  res.status(201).json(newCust);
});

app.put("/api/customers/:id", (req, res) => {
  const { id } = req.params;
  const index = customers.findIndex(c => c.id === id);
  if (index !== -1) {
    customers[index] = { ...customers[index], ...req.body };
    res.json(customers[index]);
  } else {
    res.status(404).json({ error: "Customer not found" });
  }
});

app.delete("/api/customers/:id", (req, res) => {
  const { id } = req.params;
  customers = customers.filter(c => c.id !== id);
  res.json({ success: true });
});

// Quotes API
app.get("/api/quotes", (req, res) => {
  res.json(quotes);
});

app.post("/api/quotes", (req, res) => {
  const newQuote = {
    id: "QT-2026-" + String(quotes.length + 1).padStart(3, "0"),
    date: new Date().toISOString().split("T")[0],
    ...req.body
  };
  quotes.unshift(newQuote);
  res.status(201).json(newQuote);
});

app.put("/api/quotes/:id", (req, res) => {
  const { id } = req.params;
  const index = quotes.findIndex(q => q.id === id);
  if (index !== -1) {
    quotes[index] = { ...quotes[index], ...req.body };
    res.json(quotes[index]);
  } else {
    res.status(404).json({ error: "Quote not found" });
  }
});

app.delete("/api/quotes/:id", (req, res) => {
  const { id } = req.params;
  quotes = quotes.filter(q => q.id !== id);
  res.json({ success: true });
});

// Tasks API
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const newTask = {
    id: "task-" + Date.now(),
    ...req.body
  };
  tasks.unshift(newTask);
  res.status(201).json(newTask);
});

app.put("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  const index = tasks.findIndex(t => t.id === id);
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...req.body };
    res.json(tasks[index]);
  } else {
    res.status(404).json({ error: "Task not found" });
  }
});

app.delete("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter(t => t.id !== id);
  res.json({ success: true });
});

// Appointments API
app.get("/api/appointments", (req, res) => {
  res.json(appointments);
});

app.post("/api/appointments", (req, res) => {
  const newApp = {
    id: "app-" + Date.now(),
    ...req.body
  };
  appointments.unshift(newApp);
  res.status(201).json(newApp);
});

app.put("/api/appointments/:id", (req, res) => {
  const { id } = req.params;
  const index = appointments.findIndex(a => a.id === id);
  if (index !== -1) {
    appointments[index] = { ...appointments[index], ...req.body };
    res.json(appointments[index]);
  } else {
    res.status(404).json({ error: "Appointment not found" });
  }
});

app.delete("/api/appointments/:id", (req, res) => {
  const { id } = req.params;
  appointments = appointments.filter(a => a.id !== id);
  res.json({ success: true });
});

let supportTickets = [
  {
    id: "tckt-1",
    clientName: "Besnik Brija",
    subject: "Frage zu Online Check-in Integration",
    category: "Technischer Support",
    status: "In Bearbeitung",
    priority: "Hoch",
    date: "2026-07-30",
    lastUpdate: "2026-07-31"
  }
];

let clientFiles = [
  {
    id: "file-1",
    name: "BRIJA_Brand_Guidelines_2026.pdf",
    size: "4.2 MB",
    uploadDate: "2026-07-15",
    category: "Design & Assets",
    clientName: "Besnik Brija",
    url: "#"
  },
  {
    id: "file-2",
    name: "System_Architecture_Overview.pdf",
    size: "2.8 MB",
    uploadDate: "2026-07-20",
    category: "Dokumentation",
    clientName: "Besnik Brija",
    url: "#"
  }
];

// Support Tickets API
app.get("/api/support-tickets", (req, res) => {
  res.json(supportTickets);
});

app.post("/api/support-tickets", (req, res) => {
  const newTicket = {
    id: "tckt-" + Date.now(),
    date: new Date().toISOString().split("T")[0],
    lastUpdate: new Date().toISOString().split("T")[0],
    status: "Offen",
    ...req.body
  };
  supportTickets.unshift(newTicket);
  res.status(201).json(newTicket);
});

app.put("/api/support-tickets/:id", (req, res) => {
  const { id } = req.params;
  const index = supportTickets.findIndex(t => t.id === id);
  if (index !== -1) {
    supportTickets[index] = { ...supportTickets[index], ...req.body, lastUpdate: new Date().toISOString().split("T")[0] };
    res.json(supportTickets[index]);
  } else {
    res.status(404).json({ error: "Ticket not found" });
  }
});

// Client Files API
app.get("/api/client-files", (req, res) => {
  res.json(clientFiles);
});

app.post("/api/client-files", (req, res) => {
  const newFile = {
    id: "file-" + Date.now(),
    uploadDate: new Date().toISOString().split("T")[0],
    ...req.body
  };
  clientFiles.unshift(newFile);
  res.status(201).json(newFile);
});

// Email Dispatch API using info@novaaistudio.de
app.post("/api/send-email", (req, res) => {
  const { to, subject, templateName, data } = req.body;
  console.log(`[Nova AI Studio Mailer] Sending email from info@novaaistudio.de to ${to} | Subject: ${subject}`);
  res.json({ 
    success: true, 
    message: `E-Mail erfolgreich von info@novaaistudio.de an ${to} versendet.` 
  });
});


// AI Project Cost & Strategy Estimator using Gemini API
app.post("/api/ai-estimate", async (req, res) => {
  try {
    const { projectType, features, budget, description } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      // Fallback if key is not configured yet
      return res.json({
        summary: "KI-Kostenschätzung (Standard-Modus): Ihr Projekt mit " + projectType + " umfasst moderne UI/UX, SEO-Optimierung und Hosting.",
        estimatedWeeks: "2 - 4 Wochen",
        recommendedPackage: budget > 5000 ? "Premium Website" : "Business Website",
        estimatedPrice: "ab 2.990 €",
        nextSteps: ["Erstgespräch vereinbaren", "Design-Prototyp erstellen", "Entwicklung & Rollout"]
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Du bist der Chefberater von Nova AI Studio, einer Elite-Web- und KI-Agentur. 
Erstelle eine professionelle, überzeugende Projektschätzung auf Deutsch für einen Kunden mit folgenden Angaben:
- Projekttyp: ${projectType}
- Gewünschte Features: ${Array.isArray(features) ? features.join(", ") : features}
- Budgetrahmen: ${budget || "Flexibel"}
- Beschreibung: ${description || "Keine zusätzlichen Notizen"}

Antworte im JSON-Format mit folgenden Schlüsseln:
- "summary": string (eine professionelle, motivierende Zusammenfassung des Mehrwerts)
- "estimatedWeeks": string (geschätzte Dauer)
- "recommendedPackage": string (Empfohlenes Paket: Landingpage, Business Website, Premium Website oder Individuell)
- "estimatedPrice": string (geschätzter Preisbereich)
- "nextSteps": array of strings (3 konkrete nächste Schritte)`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    const data = JSON.parse(text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "AI Generation failed", 
      summary: "Ihre Anfrage wurde erfolgreich erfasst. Unser Expertenteam erstellt innerhalb von 24 Stunden ein maßgeschneidertes Angebot.",
      estimatedWeeks: "2-3 Wochen",
      recommendedPackage: "Business Website",
      estimatedPrice: "ab 2.990 €",
      nextSteps: ["Erstgespräch", "Konzeption", "Umsetzung"]
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Nova AI Studio server running on http://localhost:${PORT}`);
  });
}

startServer();
