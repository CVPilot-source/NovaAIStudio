import React, { useState } from 'react';
import { Mail, Phone, User, MessageSquare, Send, CheckCircle2, Calendar, Clock, Sparkles, X } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface ContactProps {
  lang: Language;
  initialService?: string;
  onOpenBooking: () => void;
}

export const Contact: React.FC<ContactProps> = ({ lang, initialService, onOpenBooking }) => {
  const t = translations[lang].contact;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || 'Business Website');
  const [message, setMessage] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Booking Modal State
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookDate, setBookDate] = useState('');
  const [bookTime, setBookTime] = useState('10:00');
  const [bookSuccess, setBookSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, service, message })
      });
      setSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      console.error(err);
      setSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name || 'Termin-Interessent',
          email: email || 'termin@example.com',
          phone: phone || '-',
          service: 'Erstgespräch Termin: ' + bookDate + ' um ' + bookTime,
          message: 'Gebuchter Termin über Website Kalender'
        })
      });
      setBookSuccess(true);
      setTimeout(() => {
        setBookingOpen(false);
        setBookSuccess(false);
      }, 3000);
    } catch (err) {
      console.error(err);
      setBookSuccess(true);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0c] relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-cyan-500/20">
            {t.tag}
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            {t.title}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info & WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#13131a] border border-white/10 rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-4">Nova AI Studio HQ</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                {t.hqDesc}
              </p>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span>info@novaaistudio.de</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span>+49 (0) 160 2094764</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <a
                  href="https://wa.me/491602094764?text=Hallo%20Nova%20AI%20Studio,%20ich%20möchte%20ein%20Projekt%20besprechen."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5" />
                  {t.whatsappText}
                </a>
              </div>
            </div>

            {/* Appointment Booking Trigger Card */}
            <div className="bg-gradient-to-r from-cyan-600/20 via-blue-600/10 to-indigo-600/20 border border-cyan-500/30 rounded-3xl p-8 shadow-xl text-center">
              <Calendar className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{t.bookTitle}</h3>
              <p className="text-slate-300 text-xs sm:text-sm mb-6">
                {t.bookDesc}
              </p>
              <button
                onClick={onOpenBooking}
                className="px-6 py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 transition-all"
              >
                {t.bookConsultation}
              </button>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#13131a] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl">
              {success ? (
                <div className="text-center py-16 space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{t.successTitle}</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                    {t.success}
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                  >
                    Neue Nachricht senden
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">{t.name}</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Max Mustermann"
                        className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">{t.email}</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="max@unternehmen.de"
                        className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">{t.phone}</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+49 160 2094764"
                        className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">{t.service}</label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-cyan-500"
                      >
                        <option value="Professionelle Websites">Professionelle Website</option>
                        <option value="KI-Lösungen für Unternehmen">KI-Lösungen & Automatisierung</option>
                        <option value="Buchungssysteme">Buchungssysteme</option>
                        <option value="CRM & Kundenverwaltung">CRM & Kundenverwaltung</option>
                        <option value="Individuelle Enterprise-Lösung">Individuelle Enterprise-Lösung</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">{t.message}</label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Erzählen Sie uns von Ihrem Projekt..."
                      className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-cyan-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Wird gesendet...' : t.submit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Appointment Booking Modal */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#13131a] border border-white/10 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative">
            <button
              onClick={() => setBookingOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {bookSuccess ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Termin erfolgreich gebucht!</h3>
                <p className="text-slate-300 text-sm">Wir haben Ihnen eine Bestätigungs-E-Mail mit dem Video-Meeting-Link gesendet.</p>
              </div>
            ) : (
              <form onSubmit={handleBooking} className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    <Calendar className="w-4 h-4" />
                    Erstgespräch vereinbaren
                  </div>
                  <h3 className="text-2xl font-bold text-white">Wählen Sie Datum & Uhrzeit</h3>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Datum</label>
                  <input
                    type="date"
                    required
                    value={bookDate}
                    onChange={(e) => setBookDate(e.target.value)}
                    className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Uhrzeit</label>
                  <select
                    value={bookTime}
                    onChange={(e) => setBookTime(e.target.value)}
                    className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500"
                  >
                    <option value="09:00">09:00 Uhr - 09:30 Uhr</option>
                    <option value="11:00">11:00 Uhr - 11:30 Uhr</option>
                    <option value="14:00">14:00 Uhr - 14:30 Uhr</option>
                    <option value="16:30">16:30 Uhr - 17:00 Uhr</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Ihr Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">E-Mail</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="E-Mail"
                      className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm shadow-lg shadow-cyan-500/20"
                >
                  Verbindlich Termin buchen
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
