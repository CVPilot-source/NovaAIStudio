import React from 'react';
import { Terminal } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface FooterProps {
  lang: Language;
  onOpenLegal: (type: 'privacy' | 'imprint' | 'terms') => void;
  onNavigate: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenLegal, onNavigate }) => {
  const t = translations[lang].footer;

  return (
    <footer className="bg-[#08080a] border-t border-white/10 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
                <Terminal className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                NOVA <span className="text-cyan-400">AI STUDIO</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Die führende Web- und KI-Agentur für zukunftsweisende Unternehmen. Höchste Code-Qualität, atemberaubendes Design und messbarer ROI.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => onNavigate('about')} className="hover:text-cyan-400 transition-colors">Über uns</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-cyan-400 transition-colors">Dienstleistungen</button></li>
              <li><button onClick={() => onNavigate('portfolio')} className="hover:text-cyan-400 transition-colors">Portfolio (BRIJA)</button></li>
              <li><button onClick={() => onNavigate('pricing')} className="hover:text-cyan-400 transition-colors">Preise</button></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Rechtliches & DSGVO</h4>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => onOpenLegal('imprint')} className="hover:text-cyan-400 transition-colors">Impressum</button></li>
              <li><button onClick={() => onOpenLegal('privacy')} className="hover:text-cyan-400 transition-colors">Datenschutz (DSGVO)</button></li>
              <li><button onClick={() => onOpenLegal('terms')} className="hover:text-cyan-400 transition-colors">AGB</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <div>{t.rights}</div>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <button onClick={() => onOpenLegal('privacy')} className="hover:text-slate-300">{t.privacy}</button>
            <button onClick={() => onOpenLegal('imprint')} className="hover:text-slate-300">{t.imprint}</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
