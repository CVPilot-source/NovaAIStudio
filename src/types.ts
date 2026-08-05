export type Language = 'de' | 'en' | 'sq' | 'it' | 'fr' | 'es';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  client: string;
  duration: string;
  results: string;
  featured: boolean;
  url: string;
  tags: string[];
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  date: string;
  status: 'Neu' | 'Kontaktiert' | 'In Bearbeitung' | 'Abgeschlossen';
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  totalRevenue: string;
  status: 'Aktiv' | 'Inaktiv' | 'Lead';
  notes: string;
}

export interface Quote {
  id: string;
  clientName: string;
  service: string;
  amount: string;
  status: 'Entwurf' | 'Gesendet' | 'Angenommen' | 'Abgelehnt';
  date: string;
  validUntil: string;
}

export interface Invoice {
  id: string;
  client: string;
  amount: string;
  status: 'Bezahlt' | 'Offen' | 'Überfällig';
  date: string;
  dueDate: string;
}

export interface Task {
  id: string;
  title: string;
  project: string;
  assignee: string;
  priority: 'Hoch' | 'Mittel' | 'Niedrig';
  status: 'Zu tun' | 'In Arbeit' | 'Erledigt';
  dueDate: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  email: string;
  date: string;
  time: string;
  service: string;
  status: 'Bestätigt' | 'Ausstehend' | 'Abgesagt';
}

export interface SupportTicket {
  id: string;
  clientName: string;
  subject: string;
  category: string;
  status: 'Offen' | 'In Bearbeitung' | 'Gelöst';
  priority: 'Hoch' | 'Mittel' | 'Niedrig';
  date: string;
  lastUpdate: string;
}

export interface ClientFile {
  id: string;
  name: string;
  size: string;
  uploadDate: string;
  category: string;
  clientName: string;
  url: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
}

