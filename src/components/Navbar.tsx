import React, { useState } from 'react';
import { Globe, Menu, X, MessageSquare, Terminal, User, Shield, Briefcase } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  onNavigate: (sectionId: string) => void;
  onOpenBooking: () => void;
  onOpenClientPortal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  isAdminOpen,
  setIsAdminOpen,
  onNavigate,
  onOpenBooking,
  onOpenClientPortal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[lang].nav;

  const handleNavClick = (id: string) => {
    if (isAdminOpen) {
      setIsAdminOpen(false);
    }
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0c]/90 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo / Platform Switcher */}
        <div className="flex items-center space-x-6">
          <div 
            onClick={() => handleNavClick('hero')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                NOVA <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">AI STUDIO</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 block font-medium">
                {isAdminOpen ? 'Company Platform (Admin)' : 'High-End Web & AI Agency'}
              </span>
            </div>
          </div>

          {/* Separate Navigation Switcher between Customer Website and Company Platform */}
          <div className="hidden xl:flex items-center bg-white/5 border border-white/10 rounded-xl p-1">
            <button
              onClick={() => setIsAdminOpen(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${!isAdminOpen ? 'bg-cyan-500 text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              <Globe className="w-3.5 h-3.5" />
              Customer Website
            </button>
            <button
              onClick={() => setIsAdminOpen(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${isAdminOpen ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              <Shield className="w-3.5 h-3.5" />
              Company Platform
            </button>
          </div>
        </div>

        {/* Desktop Nav Links (Only shown on Customer Website) */}
        {!isAdminOpen ? (
          <nav className="hidden lg:flex items-center space-x-6">
            <button onClick={() => handleNavClick('hero')} className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">
              {t.home}
            </button>
            <button onClick={() => handleNavClick('services')} className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">
              {t.services}
            </button>
            <button onClick={() => handleNavClick('portfolio')} className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">
              {t.portfolio}
            </button>
            <button onClick={() => handleNavClick('pricing')} className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">
              {t.pricing}
            </button>
            <button onClick={() => handleNavClick('about')} className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">
              {t.about}
            </button>
            <button onClick={() => handleNavClick('faq')} className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">
              {t.faq}
            </button>
            <button onClick={() => handleNavClick('contact')} className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">
              {t.contact}
            </button>
          </nav>
        ) : (
          <div className="hidden lg:flex items-center text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-xl">
            🔒 Secure Company Platform & CRM Management Active
          </div>
        )}

        {/* Right Action Bar */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Language Switcher (6 languages) */}
          <div className="flex items-center bg-white/5 border border-white/10 rounded-lg p-1">
            {(['de', 'en', 'sq', 'it', 'fr', 'es'] as Language[]).map((l) => (
              <button 
                key={l}
                onClick={() => setLang(l)} 
                className={`px-2 py-1 text-[11px] font-bold uppercase rounded ${lang === l ? 'bg-cyan-500 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                {l}
              </button>
            ))}
          </div>

          {!isAdminOpen ? (
            <>
              {/* Booking CTA */}
              <button
                onClick={onOpenBooking}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold shadow-lg shadow-cyan-500/25 hover:opacity-95 transition-all"
              >
                {t.bookCall}
              </button>

              {/* Client Portal Button */}
              <button
                onClick={onOpenClientPortal}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-cyan-400 border border-cyan-500/20 transition-all flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5" />
                Portal
              </button>

              {/* Company Platform Toggle */}
              <button
                onClick={() => setIsAdminOpen(true)}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-1.5"
                title="Company Platform"
              >
                <Shield className="w-3.5 h-3.5" />
                Admin
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsAdminOpen(false)}
              className="px-4 py-2 rounded-xl bg-cyan-500 text-white text-xs font-semibold shadow-lg shadow-cyan-500/25 hover:opacity-95 transition-all flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5" />
              {t.home}
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center space-x-2 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-white/5 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0a0c] border-b border-white/10 px-4 pt-4 pb-6 space-y-3">
          <div className="flex justify-center space-x-1.5 pb-2 border-b border-white/10">
            {(['de', 'en', 'sq', 'it', 'fr', 'es'] as Language[]).map((l) => (
              <button 
                key={l}
                onClick={() => setLang(l)} 
                className={`px-2.5 py-1 text-xs font-bold uppercase rounded ${lang === l ? 'bg-cyan-500 text-white' : 'text-slate-400'}`}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-white/10">
            <button 
              onClick={() => { setIsAdminOpen(false); setMobileMenuOpen(false); }}
              className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 ${!isAdminOpen ? 'bg-cyan-500 text-white' : 'bg-white/5 text-slate-400'}`}
            >
              <Globe className="w-3.5 h-3.5" />
              Customer
            </button>
            <button 
              onClick={() => { setIsAdminOpen(true); setMobileMenuOpen(false); }}
              className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 ${isAdminOpen ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400'}`}
            >
              <Shield className="w-3.5 h-3.5" />
              Company
            </button>
          </div>

          {!isAdminOpen ? (
            <>
              <button onClick={() => handleNavClick('hero')} className="block w-full text-left py-2 text-slate-300 hover:text-cyan-400">{t.home}</button>
              <button onClick={() => handleNavClick('services')} className="block w-full text-left py-2 text-slate-300 hover:text-cyan-400">{t.services}</button>
              <button onClick={() => handleNavClick('portfolio')} className="block w-full text-left py-2 text-slate-300 hover:text-cyan-400">{t.portfolio}</button>
              <button onClick={() => handleNavClick('pricing')} className="block w-full text-left py-2 text-slate-300 hover:text-cyan-400">{t.pricing}</button>
              <button onClick={() => handleNavClick('about')} className="block w-full text-left py-2 text-slate-300 hover:text-cyan-400">{t.about}</button>
              <button onClick={() => handleNavClick('faq')} className="block w-full text-left py-2 text-slate-300 hover:text-cyan-400">{t.faq}</button>
              <button onClick={() => handleNavClick('contact')} className="block w-full text-left py-2 text-slate-300 hover:text-cyan-400">{t.contact}</button>
              <button 
                onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
                className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-center text-sm shadow-lg shadow-cyan-500/25"
              >
                {t.bookCall}
              </button>
            </>
          ) : (
            <div className="py-2 text-center text-xs text-indigo-400">
              Company Platform / Admin Mode Active
            </div>
          )}
        </div>
      )}
    </header>
  );
};
