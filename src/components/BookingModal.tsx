import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock, CheckCircle2, User, Mail, Phone, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, lang }) => {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState('2026-08-05');
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [serviceType, setServiceType] = useState('High-End Website');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  const t = {
    de: {
      title: "Kostenloses Erstgespräch buchen",
      subtitle: "Wählen Sie Ihren Wunschtermin für eine 30-minütige Strategieberatung mit unseren Experten.",
      step1: "Datum & Uhrzeit",
      step2: "Ihre Kontaktdaten",
      dateLabel: "Datum wählen",
      timeLabel: "Uhrzeit wählen",
      serviceLabel: "Projektbereich",
      name: "Vollständiger Name",
      email: "E-Mail-Adresse",
      phone: "Telefonnummer",
      back: "Zurück",
      next: "Weiter",
      confirm: "Verbindlich Termin buchen",
      successTitle: "Termin erfolgreich gebucht!",
      successDesc: "Vielen Dank! Wir haben Ihnen eine Bestätigungs-E-Mail mit dem Microsoft Teams / Google Meet Link gesendet.",
      close: "Schließen"
    },
    en: {
      title: "Book Free Consultation",
      subtitle: "Choose your preferred time for a 30-minute strategy session with our experts.",
      step1: "Date & Time",
      step2: "Your Contact Details",
      dateLabel: "Select Date",
      timeLabel: "Select Time",
      serviceLabel: "Project Area",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      back: "Back",
      next: "Next",
      confirm: "Confirm Appointment",
      successTitle: "Appointment Successfully Booked!",
      successDesc: "Thank you! We have sent you a confirmation email with the Microsoft Teams / Google Meet link.",
      close: "Close"
    },
    sq: {
      title: "Rezervo Konsultim Falas",
      subtitle: "Zgjidhni kohën tuaj të preferuar për një seancë strategjie 30-minutëshe me ekspertët tanë.",
      step1: "Data & Ora",
      step2: "Të Dhënat Tuaja",
      dateLabel: "Zgjidh Datën",
      timeLabel: "Zgjidh Orën",
      serviceLabel: "Fusha e Projektit",
      name: "Emri i Plotë",
      email: "Adresa e Email-it",
      phone: "Numri i Telefonit",
      back: "Kthehu",
      next: "Vazhdo",
      confirm: "Konfirmo Takimin",
      successTitle: "Takimi u Rezervua me Sukses!",
      successDesc: "Faleminderit! Ju kemi dërguar një email konfirmimi me linkun e Microsoft Teams / Google Meet.",
      close: "Mbyll"
    }
  }[lang];

  const availableTimes = ['09:00', '10:30', '13:00', '14:30', '16:00', '17:30'];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#13131a] border border-white/10 rounded-3xl max-w-xl w-full p-8 shadow-2xl relative text-white">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/5 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">{t.successTitle}</h3>
            <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">{t.successDesc}</p>
            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-8 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold shadow-lg shadow-cyan-500/25 transition-all"
              >
                {t.close}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">Nova AI Studio - Kalender</span>
              <h2 className="text-2xl font-extrabold text-white mt-1">{t.title}</h2>
              <p className="text-slate-400 text-sm mt-1">{t.subtitle}</p>
            </div>

            {/* Steps indicator */}
            <div className="flex items-center gap-2 mb-8">
              <div className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl ${step === 1 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-white/5 text-slate-400'}`}>
                <span>1</span> {t.step1}
              </div>
              <div className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl ${step === 2 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-white/5 text-slate-400'}`}>
                <span>2</span> {t.step2}
              </div>
            </div>

            {step === 1 ? (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">{t.dateLabel}</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">{t.timeLabel}</label>
                  <div className="grid grid-cols-3 gap-3">
                    {availableTimes.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-2.5 rounded-xl border text-sm font-semibold transition-all ${selectedTime === time ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'bg-[#0a0a0c] border-white/10 text-slate-300 hover:border-white/30'}`}
                      >
                        {time} Uhr
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">{t.serviceLabel}</label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500"
                  >
                    <option value="High-End Website">High-End Website & Web App</option>
                    <option value="AI Solutions">KI-Lösungen & Chatbots</option>
                    <option value="Booking System">Buchungssystem (Autovermietung, Hotel, etc.)</option>
                    <option value="CRM System">CRM & Kundenverwaltung</option>
                    <option value="Automation & SEO">Automatisierung & SEO</option>
                  </select>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 transition-all"
                  >
                    {t.next} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{t.name}</label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Max Mustermann"
                      className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{t.email}</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="max@unternehmen.de"
                      className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{t.phone}</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+49 160 2094764"
                      className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="bg-[#0a0a0c] border border-white/10 rounded-xl p-4 text-xs text-slate-300 space-y-1">
                  <p><strong className="text-white">Termin:</strong> {selectedDate} um {selectedTime} Uhr</p>
                  <p><strong className="text-white">Bereich:</strong> {serviceType}</p>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-3 rounded-xl border border-white/10 text-white font-semibold text-sm hover:bg-white/5 transition-colors"
                  >
                    {t.back}
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-95 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 transition-all"
                  >
                    {t.confirm}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
