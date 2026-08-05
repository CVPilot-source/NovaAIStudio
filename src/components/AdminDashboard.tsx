import React, { useState, useEffect } from 'react';
import { 
  Shield, FolderKanban, Users, FileText, BarChart3, Plus, Trash2, CheckCircle2, 
  AlertCircle, RefreshCw, Calendar, Mail, DollarSign, CheckSquare, Layers, Globe, 
  Send, Edit, Phone, Building2, Clock, Star, Tag, Briefcase, ChevronRight
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Language, Project, Lead, Customer, Quote, Invoice, Task, Appointment, EmailTemplate } from '../types';
import { translations } from '../translations';

interface AdminDashboardProps {
  lang: Language;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
}

const analyticsData = [
  { name: 'Jan', umsatz: 12000, leads: 14 },
  { name: 'Feb', umsatz: 18500, leads: 22 },
  { name: 'Mär', umsatz: 24000, leads: 29 },
  { name: 'Apr', umsatz: 31000, leads: 38 },
  { name: 'Mai', umsatz: 42000, leads: 45 },
  { name: 'Jun', umsatz: 58000, leads: 62 },
  { name: 'Jul', umsatz: 74000, leads: 84 },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ lang, projects, setProjects }) => {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'leads' | 'customers' | 'quotes' | 'invoices' | 'projects' | 'tasks' | 'appointments' | 'content' | 'emails'
  >('overview');

  const [leads, setLeads] = useState<Lead[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [emailTemplates, setEmailTemplates] = useState<EmailTemplate[]>([]);
  const [loading, setLoading] = useState(false);

  // Modals & form state
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [showAddQuoteModal, setShowAddQuoteModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);

  // Form inputs
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjCat, setNewProjCat] = useState('');
  const [newProjClient, setNewProjClient] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjUrl, setNewProjUrl] = useState('');

  const [newQuoteClient, setNewQuoteClient] = useState('');
  const [newQuoteService, setNewQuoteService] = useState('');
  const [newQuoteAmount, setNewQuoteAmount] = useState('');

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskProject, setNewTaskProject] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'Hoch' | 'Mittel' | 'Niedrig'>('Mittel');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');

  const [newCustName, setNewCustName] = useState('');
  const [newCustCompany, setNewCustCompany] = useState('');
  const [newCustEmail, setNewCustEmail] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');

  const fetchAllCRMData = async () => {
    setLoading(true);
    try {
      const [resLeads, resCust, resQuotes, resInv, resTasks, resApp, resEmails] = await Promise.all([
        fetch('/api/leads').then(r => r.json()),
        fetch('/api/customers').then(r => r.json()),
        fetch('/api/quotes').then(r => r.json()),
        fetch('/api/invoices').then(r => r.json()),
        fetch('/api/tasks').then(r => r.json()),
        fetch('/api/appointments').then(r => r.json()),
        fetch('/api/email-templates').then(r => r.json())
      ]);

      setLeads(resLeads);
      setCustomers(resCust);
      setQuotes(resQuotes);
      setInvoices(resInv);
      setTasks(resTasks);
      setAppointments(resApp);
      setEmailTemplates(resEmails);
    } catch (err) {
      console.error("Failed to load CRM data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllCRMData();
  }, []);

  // Handlers
  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newProjTitle,
          category: newProjCat || 'Webentwicklung',
          description: newProjDesc,
          client: newProjClient || 'Kunde',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
          duration: '2 Wochen',
          results: 'Hohe Performance & UI-Exzellenz',
          featured: false,
          url: newProjUrl || 'https://example.com',
          tags: ['React', 'Tailwind', 'Custom']
        })
      });
      const created = await res.json();
      setProjects([created, ...projects]);
      setShowAddProjectModal(false);
      setNewProjTitle('');
      setNewProjCat('');
      setNewProjClient('');
      setNewProjDesc('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      setProjects(projects.filter(p => p.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: newQuoteClient,
          service: newQuoteService,
          amount: newQuoteAmount,
          status: 'Gesendet',
          validUntil: '2026-09-01'
        })
      });
      const created = await res.json();
      setQuotes([created, ...quotes]);
      setShowAddQuoteModal(false);
      setNewQuoteClient('');
      setNewQuoteService('');
      setNewQuoteAmount('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTaskTitle,
          project: newTaskProject || 'Allgemein',
          assignee: 'Nova Team',
          priority: newTaskPriority,
          status: 'Zu tun',
          dueDate: newTaskDueDate || '2026-08-15'
        })
      });
      const created = await res.json();
      setTasks([created, ...tasks]);
      setShowAddTaskModal(false);
      setNewTaskTitle('');
      setNewTaskProject('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newCustName,
          company: newCustCompany,
          email: newCustEmail,
          phone: newCustPhone,
          totalRevenue: '0,00 €',
          status: 'Aktiv',
          notes: 'Neuer Kunde über Admin Dashboard erfasst.'
        })
      });
      const created = await res.json();
      setCustomers([created, ...customers]);
      setShowAddCustomerModal(false);
      setNewCustName('');
      setNewCustCompany('');
      setNewCustEmail('');
      setNewCustPhone('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] pt-24 pb-16 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-[#13131a] p-6 rounded-3xl border border-white/10 shadow-xl">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-1">
              <Shield className="w-4 h-4" />
              Nova AI Studio – Enterprise CRM & Business Suite
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">Zentrales Administrator Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Steuern Sie Leads, Kunden, Rechnungen, Projekte und KI-Dienste zentral von einem Ort.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchAllCRMData}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 transition-all flex items-center gap-2 text-xs font-semibold"
              title="Daten aktualisieren"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Aktualisieren
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 border-b border-white/10 mb-8 overflow-x-auto pb-2 scrollbar-thin">
          {[
            { id: 'overview', label: 'Übersicht', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'leads', label: `Leads (${leads.length})`, icon: <Users className="w-4 h-4" /> },
            { id: 'customers', label: `Kunden (${customers.length})`, icon: <Building2 className="w-4 h-4" /> },
            { id: 'quotes', label: `Angebote (${quotes.length})`, icon: <FileText className="w-4 h-4" /> },
            { id: 'invoices', label: `Rechnungen (${invoices.length})`, icon: <DollarSign className="w-4 h-4" /> },
            { id: 'projects', label: `Projekte (${projects.length})`, icon: <FolderKanban className="w-4 h-4" /> },
            { id: 'tasks', label: `Aufgaben (${tasks.length})`, icon: <CheckSquare className="w-4 h-4" /> },
            { id: 'appointments', label: `Termine (${appointments.length})`, icon: <Calendar className="w-4 h-4" /> },
            { id: 'content', label: 'Portfolio & Services', icon: <Layers className="w-4 h-4" /> },
            { id: 'emails', label: 'E-Mail Vorlagen', icon: <Mail className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === tab.id 
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20' 
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#13131a] border border-white/10 rounded-2xl p-6 shadow-xl">
                <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Gesamtumsatz (2026)</div>
                <div className="text-3xl font-extrabold text-cyan-400">74.000 €</div>
                <div className="text-xs text-emerald-400 mt-2 font-medium">↑ +32% zum Vormonat</div>
              </div>
              <div className="bg-[#13131a] border border-white/10 rounded-2xl p-6 shadow-xl">
                <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Aktive Leads</div>
                <div className="text-3xl font-extrabold text-white">{leads.length}</div>
                <div className="text-xs text-cyan-400 mt-2 font-medium">Schnelle Bearbeitung empfohlen</div>
              </div>
              <div className="bg-[#13131a] border border-white/10 rounded-2xl p-6 shadow-xl">
                <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Aktive Projekte</div>
                <div className="text-3xl font-extrabold text-white">{projects.length}</div>
                <div className="text-xs text-emerald-400 mt-2 font-medium">100% On-Time Delivery</div>
              </div>
              <div className="bg-[#13131a] border border-white/10 rounded-2xl p-6 shadow-xl">
                <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Kundenzufriedenheit</div>
                <div className="text-3xl font-extrabold text-emerald-400">99.9%</div>
                <div className="text-xs text-slate-400 mt-2 font-medium">Basierend auf 120+ Projekten</div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-[#13131a] border border-white/10 rounded-3xl p-6 shadow-xl">
                <h3 className="text-lg font-bold mb-6">Umsatzentwicklung 2026 (€)</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analyticsData}>
                      <defs>
                        <linearGradient id="colorUmsatz" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip contentStyle={{ backgroundColor: '#13131a', borderColor: '#334155', borderRadius: '12px' }} />
                      <Area type="monotone" dataKey="umsatz" stroke="#06b6d4" fillOpacity={1} fill="url(#colorUmsatz)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-[#13131a] border border-white/10 rounded-3xl p-6 shadow-xl">
                <h3 className="text-lg font-bold mb-6">Neue Leads / Anfragen</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analyticsData}>
                      <XAxis dataKey="name" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip contentStyle={{ backgroundColor: '#13131a', borderColor: '#334155', borderRadius: '12px' }} />
                      <Bar dataKey="leads" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LEADS */}
        {activeTab === 'leads' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Lead Management & Kontaktanfragen</h2>
              <span className="text-xs text-slate-400">Eingehende Anfragen direkt von der Website</span>
            </div>
            <div className="bg-[#13131a] border border-white/10 rounded-3xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-slate-400 text-xs uppercase tracking-wider border-b border-white/10">
                    <tr>
                      <th className="p-4">Name / Firma</th>
                      <th className="p-4">Kontakt</th>
                      <th className="p-4">Dienstleistung</th>
                      <th className="p-4">Nachricht</th>
                      <th className="p-4">Datum</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-white/[0.02]">
                        <td className="p-4 font-semibold text-white">
                          <div>{lead.name}</div>
                          <div className="text-xs text-slate-400">{lead.company}</div>
                        </td>
                        <td className="p-4 text-slate-300 text-xs">
                          <div>{lead.email}</div>
                          <div>{lead.phone}</div>
                        </td>
                        <td className="p-4">
                          <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold">
                            {lead.service}
                          </span>
                        </td>
                        <td className="p-4 text-slate-300 text-xs max-w-xs truncate">{lead.message}</td>
                        <td className="p-4 text-slate-400 text-xs">{lead.date}</td>
                        <td className="p-4">
                          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
                            {lead.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CUSTOMERS */}
        {activeTab === 'customers' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Kunden-Datenbank</h2>
              <button
                onClick={() => setShowAddCustomerModal(true)}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-white font-bold text-xs uppercase flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Kunde hinzufügen
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {customers.map((cust) => (
                <div key={cust.id} className="bg-[#13131a] border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-white">{cust.name}</h3>
                        <div className="text-xs text-cyan-400">{cust.company}</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
                        {cust.status}
                      </span>
                    </div>
                    <div className="space-y-2 text-xs text-slate-300 mb-4">
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        {cust.email}
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        {cust.phone}
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 text-xs text-slate-300 mb-4">
                      <span className="text-slate-400 block mb-1">Notizen:</span>
                      {cust.notes}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex justify-between items-center text-xs">
                    <span className="text-slate-400">Gesamtumsatz:</span>
                    <span className="font-bold text-cyan-400 text-sm">{cust.totalRevenue}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: QUOTES */}
        {activeTab === 'quotes' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Angebotsmanagement</h2>
              <button
                onClick={() => setShowAddQuoteModal(true)}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-white font-bold text-xs uppercase flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Neues Angebot
              </button>
            </div>
            <div className="bg-[#13131a] border border-white/10 rounded-3xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-slate-400 text-xs uppercase tracking-wider border-b border-white/10">
                  <tr>
                    <th className="p-4">Angebots-ID</th>
                    <th className="p-4">Kunde</th>
                    <th className="p-4">Dienstleistung</th>
                    <th className="p-4">Betrag</th>
                    <th className="p-4">Datum</th>
                    <th className="p-4">Gültig bis</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {quotes.map((q) => (
                    <tr key={q.id} className="hover:bg-white/[0.02]">
                      <td className="p-4 font-mono font-bold text-cyan-400">{q.id}</td>
                      <td className="p-4 font-semibold text-white">{q.clientName}</td>
                      <td className="p-4 text-slate-300">{q.service}</td>
                      <td className="p-4 font-bold text-white">{q.amount}</td>
                      <td className="p-4 text-slate-400 text-xs">{q.date}</td>
                      <td className="p-4 text-slate-400 text-xs">{q.validUntil}</td>
                      <td className="p-4">
                        <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold">
                          {q.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: INVOICES */}
        {activeTab === 'invoices' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Rechnungsmanagement</h2>
              <span className="text-xs text-slate-400">Übersicht aller Ausgangsrechnungen</span>
            </div>
            <div className="bg-[#13131a] border border-white/10 rounded-3xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-slate-400 text-xs uppercase tracking-wider border-b border-white/10">
                  <tr>
                    <th className="p-4">Rechnungs-Nr.</th>
                    <th className="p-4">Kunde</th>
                    <th className="p-4">Betrag</th>
                    <th className="p-4">Datum</th>
                    <th className="p-4">Fälligkeit</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-white/[0.02]">
                      <td className="p-4 font-mono font-bold text-cyan-400">{inv.id}</td>
                      <td className="p-4 font-semibold text-white">{inv.client}</td>
                      <td className="p-4 font-bold text-white">{inv.amount}</td>
                      <td className="p-4 text-slate-400 text-xs">{inv.date}</td>
                      <td className="p-4 text-slate-400 text-xs">{inv.dueDate}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          inv.status === 'Bezahlt' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                        }`}>
                          {inv.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Projektmanagement & Portfolio</h2>
              <button
                onClick={() => setShowAddProjectModal(true)}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-white font-bold text-xs uppercase flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Neues Projekt
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((proj) => (
                <div key={proj.id} className="bg-[#13131a] border border-white/10 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between">
                  <div>
                    <div className="h-40 overflow-hidden relative">
                      <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute top-3 left-3 bg-black/60 px-3 py-1 rounded-full text-xs font-semibold text-cyan-400">
                        {proj.category}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold mb-2">{proj.title}</h3>
                      <p className="text-slate-400 text-xs mb-4 line-clamp-2">{proj.description}</p>
                      <div className="text-xs text-slate-300">Kunde: <span className="font-semibold text-white">{proj.client}</span></div>
                    </div>
                  </div>
                  <div className="p-5 pt-0 flex justify-between items-center border-t border-white/10 mt-4">
                    <span className="text-xs text-emerald-400 font-medium">{proj.results}</span>
                    <button
                      onClick={() => handleDeleteProject(proj.id)}
                      className="p-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-colors"
                      title="Projekt löschen"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: TASKS */}
        {activeTab === 'tasks' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Aufgaben-Management (Kanban & Liste)</h2>
              <button
                onClick={() => setShowAddTaskModal(true)}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-white font-bold text-xs uppercase flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Aufgabe erstellen
              </button>
            </div>
            <div className="bg-[#13131a] border border-white/10 rounded-3xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-slate-400 text-xs uppercase tracking-wider border-b border-white/10">
                  <tr>
                    <th className="p-4">Aufgabe</th>
                    <th className="p-4">Projekt</th>
                    <th className="p-4">Zuständig</th>
                    <th className="p-4">Priorität</th>
                    <th className="p-4">Fälligkeit</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {tasks.map((t) => (
                    <tr key={t.id} className="hover:bg-white/[0.02]">
                      <td className="p-4 font-semibold text-white">{t.title}</td>
                      <td className="p-4 text-cyan-400 text-xs">{t.project}</td>
                      <td className="p-4 text-slate-300 text-xs">{t.assignee}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          t.priority === 'Hoch' ? 'bg-red-500/10 text-red-400' : 'bg-amber-500/10 text-amber-400'
                        }`}>
                          {t.priority}
                        </span>
                      </td>
                      <td className="p-4 text-slate-400 text-xs">{t.dueDate}</td>
                      <td className="p-4">
                        <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold">
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 8: APPOINTMENTS */}
        {activeTab === 'appointments' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Termin-Kalender & Beratungsgespräche</h2>
              <span className="text-xs text-slate-400">Gebuchte Kundentermine</span>
            </div>
            <div className="bg-[#13131a] border border-white/10 rounded-3xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-slate-400 text-xs uppercase tracking-wider border-b border-white/10">
                  <tr>
                    <th className="p-4">Kunde</th>
                    <th className="p-4">E-Mail</th>
                    <th className="p-4">Dienstleistung</th>
                    <th className="p-4">Datum</th>
                    <th className="p-4">Uhrzeit</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {appointments.map((app) => (
                    <tr key={app.id} className="hover:bg-white/[0.02]">
                      <td className="p-4 font-semibold text-white">{app.clientName}</td>
                      <td className="p-4 text-slate-300 text-xs">{app.email}</td>
                      <td className="p-4 text-cyan-400 text-xs">{app.service}</td>
                      <td className="p-4 text-slate-300 text-xs">{app.date}</td>
                      <td className="p-4 font-mono text-white text-xs">{app.time} Uhr</td>
                      <td className="p-4">
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 9: CONTENT & SERVICES */}
        {activeTab === 'content' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-xl font-bold">Dienstleistungen, Preise & Website-Inhalte</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#13131a] border border-white/10 rounded-2xl p-6 shadow-xl">
                <h3 className="font-bold text-cyan-400 mb-2">Webentwicklung & Plattformen</h3>
                <p className="text-xs text-slate-400 mb-4">High-End React, Next.js und Vue.js Webanwendungen.</p>
                <div className="text-sm font-bold text-white">Ab 2.990 €</div>
              </div>
              <div className="bg-[#13131a] border border-white/10 rounded-2xl p-6 shadow-xl">
                <h3 className="font-bold text-blue-400 mb-2">KI-Automatisierungen & Chatbots</h3>
                <p className="text-xs text-slate-400 mb-4">Integration von Gemini AI für Kundenservice & Workflows.</p>
                <div className="text-sm font-bold text-white">Ab 3.490 €</div>
              </div>
              <div className="bg-[#13131a] border border-white/10 rounded-2xl p-6 shadow-xl">
                <h3 className="font-bold text-emerald-400 mb-2">E-Commerce & Buchungssysteme</h3>
                <p className="text-xs text-slate-400 mb-4">Maßgeschneiderte Shops und Echtzeit-Terminkalender.</p>
                <div className="text-sm font-bold text-white">Ab 3.990 €</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 10: EMAIL TEMPLATES */}
        {activeTab === 'emails' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-xl font-bold">E-Mail Vorlagen & Automationen</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {emailTemplates.map((tmpl) => (
                <div key={tmpl.id} className="bg-[#13131a] border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-white mb-1">{tmpl.name}</h3>
                    <div className="text-xs text-cyan-400 mb-4">Betreff: {tmpl.subject}</div>
                    <div className="bg-white/5 p-4 rounded-xl text-xs font-mono text-slate-300 whitespace-pre-wrap mb-4">
                      {tmpl.body}
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold">
                      Vorlage bearbeiten
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ADD PROJECT MODAL */}
      {showAddProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#13131a] border border-white/10 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative">
            <h3 className="text-2xl font-bold text-white mb-6">Neues Projekt hinzufügen</h3>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Projekttitel</label>
                <input
                  type="text"
                  required
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                  placeholder="z.B. Hotel Albatros Portal"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Kategorie</label>
                <input
                  type="text"
                  required
                  value={newProjCat}
                  onChange={(e) => setNewProjCat(e.target.value)}
                  placeholder="z.B. Hospitality & Tourismus"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Kunde</label>
                <input
                  type="text"
                  required
                  value={newProjClient}
                  onChange={(e) => setNewProjClient(e.target.value)}
                  placeholder="z.B. Hotel Albatros GmbH"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Beschreibung</label>
                <textarea
                  rows={3}
                  required
                  value={newProjDesc}
                  onChange={(e) => setNewProjDesc(e.target.value)}
                  placeholder="Beschreibung des Projekts..."
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Live URL</label>
                <input
                  type="url"
                  value={newProjUrl}
                  onChange={(e) => setNewProjUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddProjectModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-cyan-500 text-white text-xs font-semibold"
                >
                  Projekt speichern
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD QUOTE MODAL */}
      {showAddQuoteModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#13131a] border border-white/10 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative">
            <h3 className="text-2xl font-bold text-white mb-6">Neues Angebot erstellen</h3>
            <form onSubmit={handleCreateQuote} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Kundenname / Firma</label>
                <input
                  type="text"
                  required
                  value={newQuoteClient}
                  onChange={(e) => setNewQuoteClient(e.target.value)}
                  placeholder="z.B. Hotel Albatros GmbH"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Dienstleistung</label>
                <input
                  type="text"
                  required
                  value={newQuoteService}
                  onChange={(e) => setNewQuoteService(e.target.value)}
                  placeholder="z.B. Premium Website & Buchungssystem"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Betrag (€)</label>
                <input
                  type="text"
                  required
                  value={newQuoteAmount}
                  onChange={(e) => setNewQuoteAmount(e.target.value)}
                  placeholder="z.B. 4.990,00 €"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddQuoteModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-cyan-500 text-white text-xs font-semibold"
                >
                  Angebot erstellen
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD TASK MODAL */}
      {showAddTaskModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#13131a] border border-white/10 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative">
            <h3 className="text-2xl font-bold text-white mb-6">Neue Aufgabe hinzufügen</h3>
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Aufgabentitel</label>
                <input
                  type="text"
                  required
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="z.B. API Integration für Zahlungssystem"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Projekt</label>
                <input
                  type="text"
                  required
                  value={newTaskProject}
                  onChange={(e) => setNewTaskProject(e.target.value)}
                  placeholder="z.B. BRIJA Autonoleggio"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Priorität</label>
                <select
                  value={newTaskPriority}
                  onChange={(e) => setNewTaskPriority(e.target.value as any)}
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                >
                  <option value="Hoch">Hoch</option>
                  <option value="Mittel">Mittel</option>
                  <option value="Niedrig">Niedrig</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Fälligkeitsdatum</label>
                <input
                  type="date"
                  value={newTaskDueDate}
                  onChange={(e) => setNewTaskDueDate(e.target.value)}
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddTaskModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-cyan-500 text-white text-xs font-semibold"
                >
                  Aufgabe speichern
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD CUSTOMER MODAL */}
      {showAddCustomerModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#13131a] border border-white/10 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative">
            <h3 className="text-2xl font-bold text-white mb-6">Neuen Kunden hinzufügen</h3>
            <form onSubmit={handleCreateCustomer} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Ansprechpartner</label>
                <input
                  type="text"
                  required
                  value={newCustName}
                  onChange={(e) => setNewCustName(e.target.value)}
                  placeholder="z.B. Dr. Elena Marku"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Unternehmensname</label>
                <input
                  type="text"
                  required
                  value={newCustCompany}
                  onChange={(e) => setNewCustCompany(e.target.value)}
                  placeholder="z.B. Marku Dental GmbH"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">E-Mail</label>
                <input
                  type="email"
                  required
                  value={newCustEmail}
                  onChange={(e) => setNewCustEmail(e.target.value)}
                  placeholder="elena@markudental.com"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Telefon</label>
                <input
                  type="text"
                  required
                  value={newCustPhone}
                  onChange={(e) => setNewCustPhone(e.target.value)}
                  placeholder="+49 171 1234567"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddCustomerModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-cyan-500 text-white text-xs font-semibold"
                >
                  Kunde speichern
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
