import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2, Star, Shield, Zap } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface HeroProps {
  lang: Language;
  onNavigate: (id: string) => void;
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onNavigate, onOpenBooking }) => {
  const t = translations[lang].hero;

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0a0a0c] pt-12 pb-24">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-600/20 via-blue-600/15 to-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 shadow-xl">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs sm:text-sm font-medium text-slate-300">{t.badge}</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
          {t.title1} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400">
            {t.title2}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-slate-400 mb-10 leading-relaxed font-normal">
          {t.subtitle}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-base shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group"
          >
            {t.ctaPrimary}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => onNavigate('portfolio')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-semibold text-base border border-white/10 backdrop-blur-md transition-all flex items-center justify-center gap-2"
          >
            {t.ctaSecondary}
          </button>
        </div>

        {/* Trust Badges & Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-10 border-t border-white/10">
          <div className="flex items-center justify-center space-x-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <Zap className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="text-base font-bold text-white">{t.stat1}</div>
              <div className="text-xs text-slate-400">High-End Engineering</div>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Star className="w-6 h-6 fill-emerald-400" />
            </div>
            <div className="text-left">
              <div className="text-base font-bold text-white">{t.stat2}</div>
              <div className="text-xs text-slate-400">Performance First</div>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Shield className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="text-base font-bold text-white">{t.stat3}</div>
              <div className="text-xs text-slate-400">Enterprise Grade</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
