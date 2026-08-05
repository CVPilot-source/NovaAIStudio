import React, { useState, useEffect } from 'react';
import { 
  User, Lock, Shield, FileText, FolderKanban, MessageSquare, Download, 
  CheckCircle2, AlertCircle, Plus, Send, LogOut, Building2, Calendar, Check, X, ArrowRight
} from 'lucide-react';
import { Language, Quote, Invoice, SupportTicket, ClientFile, Task } from '../types';

interface ClientPortalProps {
  lang: Language;
  onClose: () => void;
}

export const ClientPortal: React.FC<ClientPortalProps> = ({ lang, onClose }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('info@brija-rent.example.com');
  const [password, setPassword] = useState('••••••••');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'projects' | 'quotes' | 'invoices' | 'tickets' | 'files'>('dashboard');

  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [files, setFiles] = useState<ClientFile[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  // New ticket modal
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Technischer Support');
  const [ticketPriority, setTicketPriority] = useState<'Hoch' | 'Mittel' | 'Niedrig'>('Mittel');

  const fetchClientData = async () => {
    try {
      const [resQuotes, resInv, resTickets, resFiles, resTasks] = await Promise.all([
        fetch('/api/quotes').then(r => r.json()),
        fetch('/api/invoices').then(r => r.json()),
        fetch('/api/support-tickets').then(r => r.json()),
        fetch('/api/client-files').then(r => r.json()),
        fetch('/api/tasks').then(r => r.json())
      ]);
      setQuotes(resQuotes);
      setInvoices(resInv);
      setTickets(resTickets);
      setFiles(resFiles);
      setTasks(resTasks);
    } catch (err) {
      console.error("Failed to load client portal data", err);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchClientData();
    }
  }, [isLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleUpdateQuoteStatus = async (id: string, newStatus: 'Angenommen' | 'Abgelehnt') => {
    try {
      await fetch(`/api/quotes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      // Also trigger email notification simulation
      await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: 'info@novaaistudio.de',
          subject: `Angebot ${id} wurde ${newStatus}`,
          templateName: 'quote_status_update',
          data: { id, status: newStatus }
        })
      });
      fetchClientData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/support-tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: "Besnik Brija (BRIJA Rent a Car)",
          subject: ticketSubject,
          category: ticketCategory,
          priority: ticketPriority
        })
      });
      setShowNewTicketModal(false);
      setTicketSubject('');
      fetchClientData();
    } catch (err) {
      console.error(err);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
        <div className="bg-[#13131a] border border-white/10 rounded-3xl max-w-md w-full p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4">
              <Shield className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-extrabold text-white">Nova Client Portal</h2>
            <p className="text-slate-400 text-xs mt-2">Sicherer Login für Kunden, Projekte, Rechnungen & Support</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">E-Mail-Adresse</label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Passwort</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2"
            >
              <span>Portal betreten</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-2">
              <span className="text-xs text-slate-500">Demo-Zugang vorausgefüllt (BRIJA Rent a Car)</span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0c] text-white flex flex-col overflow-hidden animate-in fade-in duration-300">
      {/* Top Navigation Bar */}
      <header className="bg-[#13131a] border-b border-white/10 px-6 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
            N
          </div>
          <div>
            <h1 className="text-sm font-bold text-white">BRIJA Rent a Car GmbH</h1>
            <p className="text-xs text-cyan-400">Portal-Mitglied • Premiumkunde</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-right text-xs">
            <div className="text-slate-300 font-medium">info@brija-rent.example.com</div>
            <div className="text-emerald-400">● Gesicherte Verbindung (SSL)</div>
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors flex items-center gap-2 text-xs font-semibold"
          >
            <LogOut className="w-4 h-4" />
            Abmelden
          </button>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-cyan-500 text-white hover:bg-cyan-400 transition-colors text-xs font-bold"
          >
            Website schließen
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Tabs */}
        <aside className="w-64 bg-[#13131a]/60 border-r border-white/10 p-4 space-y-1 shrink-0 hidden md:block">
          {[
            { id: 'dashboard', label: 'Übersicht', icon: <Building2 className="w-4 h-4" /> },
            { id: 'projects', label: 'Projekte & Status', icon: <FolderKanban className="w-4 h-4" /> },
            { id: 'quotes', label: 'Angebote & Verträge', icon: <FileText className="w-4 h-4" /> },
            { id: 'invoices', label: 'Rechnungen & Zahlungen', icon: <FileText className="w-4 h-4" /> },
            { id: 'tickets', label: 'Support & Tickets', icon: <MessageSquare className="w-4 h-4" /> },
            { id: 'files', label: 'Dateien & Assets', icon: <Download className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-3 transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Dynamic Body */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[#0a0a0c]">
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="bg-gradient-to-r from-cyan-950/40 via-[#13131a] to-blue-950/40 border border-cyan-500/20 rounded-3xl p-8 shadow-2xl">
                <div className="text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">Willkommen im Kundenportal</div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">BRIJA Autovermietung Plattform</h2>
                <p className="text-slate-300 text-sm max-w-2xl">Ihr Projekt ist erfolgreich live. Sie können hier jederzeit den Status einsehen, Angebote freigeben, Rechnungen herunterladen oder Support-Tickets eröffnen.</p>
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-[#13131a] border border-white/10 rounded-2xl p-6">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Aktive Projekte</div>
                  <div className="text-3xl font-extrabold text-white">1</div>
                  <div className="text-xs text-emerald-400 mt-2">100% Online & Live</div>
                </div>
                <div className="bg-[#13131a] border border-white/10 rounded-2xl p-6">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Offene Angebote</div>
                  <div className="text-3xl font-extrabold text-cyan-400">{quotes.filter(q => q.status === 'Gesendet').length}</div>
                  <div className="text-xs text-slate-400 mt-2">Warten auf Freigabe</div>
                </div>
                <div className="bg-[#13131a] border border-white/10 rounded-2xl p-6">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Rechnungsstatus</div>
                  <div className="text-3xl font-extrabold text-emerald-400">Bezahlt</div>
                  <div className="text-xs text-slate-400 mt-2">Keine offenen Posten</div>
                </div>
                <div className="bg-[#13131a] border border-white/10 rounded-2xl p-6">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Support Tickets</div>
                  <div className="text-3xl font-extrabold text-white">{tickets.length}</div>
                  <div className="text-xs text-cyan-400 mt-2">Schnelle Bearbeitung</div>
                </div>
              </div>

              {/* Recent Activity / Projects */}
              <div className="bg-[#13131a] border border-white/10 rounded-3xl p-6 shadow-xl">
                <h3 className="text-lg font-bold mb-4">Projekt-Meilensteine</h3>
                <div className="space-y-4">
                  {tasks.map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                      <div>
                        <div className="font-semibold text-sm text-white">{t.title}</div>
                        <div className="text-xs text-cyan-400 mt-0.5">Projekt: {t.project}</div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
                        {t.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h2 className="text-xl font-bold">Ihre aktiven Projekte</h2>
              <div className="bg-[#13131a] border border-white/10 rounded-3xl p-6 shadow-xl space-y-6">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold">Autovermietung & Fuhrpark</span>
                    <h3 className="text-2xl font-bold text-white mt-2">BRIJA Autonoleggio Platform</h3>
                    <p className="text-slate-300 text-sm mt-2">Echtzeit-Fahrzeugverfügbarkeit, digitaler Check-in, mehrsprachiges Interface (DE, SQ, EN).</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10 shrink-0">
                    <div className="text-xs text-slate-400">Live URL</div>
                    <a href="https://brija-rent.example.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 font-semibold text-sm hover:underline mt-1 block">
                      https://brija-rent.example.com ↗
                    </a>
                  </div>
                </div>
                <div className="border-t border-white/10 pt-6">
                  <h4 className="text-sm font-bold text-slate-300 mb-4">Projektfortschritt & Meilensteine</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 text-xs">
                      <span>1. UI/UX Design & Wireframing</span>
                      <span className="text-emerald-400 font-bold">Abgeschlossen</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 text-xs">
                      <span>2. Backend & Buchungs-Engine</span>
                      <span className="text-emerald-400 font-bold">Abgeschlossen</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 text-xs">
                      <span>3. Mehrsprachigkeit & SEO Optimierung</span>
                      <span className="text-cyan-400 font-bold">Live geschaltet</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'quotes' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h2 className="text-xl font-bold">Angebote & Verträge</h2>
              <div className="grid grid-cols-1 gap-6">
                {quotes.map((q) => (
                  <div key={q.id} className="bg-[#13131a] border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-mono text-cyan-400 font-bold">{q.id}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold">{q.status}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white">{q.service}</h3>
                      <p className="text-xs text-slate-400 mt-1">Ausgestellt am {q.date} • Gültig bis {q.validUntil}</p>
                    </div>
                    <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                      <span className="text-xl font-extrabold text-white">{q.amount}</span>
                      {q.status === 'Gesendet' && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateQuoteStatus(q.id, 'Angenommen')}
                            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Annehmen
                          </button>
                          <button
                            onClick={() => handleUpdateQuoteStatus(q.id, 'Abgelehnt')}
                            className="px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white text-xs font-bold flex items-center gap-1"
                          >
                            <X className="w-3.5 h-3.5" />
                            Ablehnen
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'invoices' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h2 className="text-xl font-bold">Rechnungen & Zahlungsübersicht</h2>
              <div className="bg-[#13131a] border border-white/10 rounded-3xl overflow-hidden shadow-xl">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-slate-400 text-xs uppercase tracking-wider border-b border-white/10">
                    <tr>
                      <th className="p-4">Rechnungs-Nr.</th>
                      <th className="p-4">Betrag</th>
                      <th className="p-4">Datum</th>
                      <th className="p-4">Fälligkeit</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">PDF Download</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {invoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-white/[0.02]">
                        <td className="p-4 font-mono font-bold text-cyan-400">{inv.id}</td>
                        <td className="p-4 font-bold text-white">{inv.amount}</td>
                        <td className="p-4 text-slate-400 text-xs">{inv.date}</td>
                        <td className="p-4 text-slate-400 text-xs">{inv.dueDate}</td>
                        <td className="p-4">
                          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
                            {inv.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => alert(`PDF Download für Rechnung ${inv.id} gestartet (info@novaaistudio.de)`)}
                            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-cyan-400 text-xs font-semibold flex items-center gap-1.5 ml-auto"
                          >
                            <Download className="w-3.5 h-3.5" />
                            PDF
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'tickets' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Support & Tickets</h2>
                <button
                  onClick={() => setShowNewTicketModal(true)}
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-white font-bold text-xs uppercase flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Neues Ticket
                </button>
              </div>

              <div className="bg-[#13131a] border border-white/10 rounded-3xl overflow-hidden shadow-xl">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-slate-400 text-xs uppercase tracking-wider border-b border-white/10">
                    <tr>
                      <th className="p-4">Ticket-ID</th>
                      <th className="p-4">Betreff</th>
                      <th className="p-4">Kategorie</th>
                      <th className="p-4">Priorität</th>
                      <th className="p-4">Datum</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {tickets.map((tckt) => (
                      <tr key={tckt.id} className="hover:bg-white/[0.02]">
                        <td className="p-4 font-mono font-bold text-cyan-400">{tckt.id}</td>
                        <td className="p-4 font-semibold text-white">{tckt.subject}</td>
                        <td className="p-4 text-slate-300 text-xs">{tckt.category}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            tckt.priority === 'Hoch' ? 'bg-red-500/10 text-red-400' : 'bg-amber-500/10 text-amber-400'
                          }`}>
                            {tckt.priority}
                          </span>
                        </td>
                        <td className="p-4 text-slate-400 text-xs">{tckt.date}</td>
                        <td className="p-4">
                          <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold">
                            {tckt.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'files' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h2 className="text-xl font-bold">Dateien & Assets</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {files.map((file) => (
                  <div key={file.id} className="bg-[#13131a] border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
                        <FileText className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-white mb-1 truncate">{file.name}</h3>
                      <div className="text-xs text-cyan-400 mb-4">{file.category}</div>
                      <div className="text-xs text-slate-400">Größe: {file.size} • Hochgeladen: {file.uploadDate}</div>
                    </div>
                    <div className="pt-4 border-t border-white/10 mt-4 flex justify-end">
                      <button
                        onClick={() => alert(`Download gestartet für ${file.name}`)}
                        className="px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500 hover:text-white text-cyan-400 text-xs font-bold flex items-center gap-2 transition-all"
                      >
                        <Download className="w-4 h-4" />
                        Herunterladen
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* NEW TICKET MODAL */}
      {showNewTicketModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#13131a] border border-white/10 rounded-3xl max-w-md w-full p-8 shadow-2xl relative">
            <h3 className="text-xl font-bold text-white mb-6">Support-Ticket eröffnen</h3>
            <form onSubmit={handleCreateTicket} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Betreff</label>
                <input
                  type="text"
                  required
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  placeholder="z.B. Fragen zur Domain-Konfiguration"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Kategorie</label>
                <select
                  value={ticketCategory}
                  onChange={(e) => setTicketCategory(e.target.value)}
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                >
                  <option value="Technischer Support">Technischer Support</option>
                  <option value="Design & Features">Design & Features</option>
                  <option value="Rechnung & Vertrag">Rechnung & Vertrag</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Priorität</label>
                <select
                  value={ticketPriority}
                  onChange={(e) => setTicketPriority(e.target.value as any)}
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                >
                  <option value="Hoch">Hoch</option>
                  <option value="Mittel">Mittel</option>
                  <option value="Niedrig">Niedrig</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowNewTicketModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-semibold"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-cyan-500 text-white text-xs font-bold"
                >
                  Ticket absenden
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
