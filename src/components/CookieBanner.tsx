import React, { useState, useEffect } from 'react';
import { Shield, Check, X } from 'lucide-react';
import { Language } from '../types';

interface CookieBannerProps {
  lang: Language;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ lang }) => {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('nova_cookie_consent');
    if (consent) {
      setAccepted(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('nova_cookie_consent', 'all');
    setAccepted(true);
  };

  const handleAcceptEssential = () => {
    localStorage.setItem('nova_cookie_consent', 'essential');
    setAccepted(true);
  };

  if (accepted) return null;

  const content = {
    de: {
      title: "Cookie-Einstellungen & Datenschutz",
      desc: "Wir verwenden Cookies und Analysetools, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten und unsere Performance zu optimieren.",
      acceptAll: "Alle akzeptieren",
      acceptEssential: "Nur essenzielle",
      privacyLink: "Datenschutz"
    },
    en: {
      title: "Cookie Settings & Privacy",
      desc: "We use cookies and analytics tools to ensure you get the best experience on our website and to optimize our performance.",
      acceptAll: "Accept All",
      acceptEssential: "Essential Only",
      privacyLink: "Privacy Policy"
    },
    sq: {
      title: "Cilësimet e Cookie & Privatësia",
      desc: "Ne përdorim cookies dhe mjete analitike për t'ju siguruar eksperiencën më të mirë në uebsajtin tonë dhe për të optimizuar performancën.",
      acceptAll: "Prano të Gjitha",
      acceptEssential: "Vetëm Esenciale",
      privacyLink: "Privatësia"
    }
  }[lang];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#13131a]/95 backdrop-blur-xl border-t border-white/10 p-4 sm:p-6 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 mt-1">
            <Shield className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-white font-bold text-base mb-1">{content.title}</h3>
            <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
              {content.desc}{' '}
              <span className="text-cyan-400 underline cursor-pointer">{content.privacyLink}</span>.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
          <button
            onClick={handleAcceptEssential}
            className="flex-1 md:flex-none px-4 py-2.5 rounded-xl border border-white/10 text-white text-sm font-semibold hover:bg-white/5 transition-colors"
          >
            {content.acceptEssential}
          </button>
          <button
            onClick={handleAcceptAll}
            className="flex-1 md:flex-none px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-cyan-500/25 hover:opacity-95 transition-all"
          >
            {content.acceptAll}
          </button>
        </div>
      </div>
    </div>
  );
};
