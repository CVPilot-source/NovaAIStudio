import React from 'react';
import { Globe, Bot, Calendar, Users, Zap, TrendingUp, ShieldCheck, ShoppingBag, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface ServicesProps {
  lang: Language;
  onSelectService: (serviceName: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-6 h-6 text-cyan-400" />,
  ShoppingBag: <ShoppingBag className="w-6 h-6 text-pink-400" />,
  Bot: <Bot className="w-6 h-6 text-blue-400" />,
  Calendar: <Calendar className="w-6 h-6 text-indigo-400" />,
  Users: <Users className="w-6 h-6 text-emerald-400" />,
  Zap: <Zap className="w-6 h-6 text-amber-400" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-purple-400" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-rose-400" />
};

export const Services: React.FC<ServicesProps> = ({ lang, onSelectService }) => {
  const t = translations[lang].services;

  return (
    <section id="services" className="py-24 bg-[#0a0a0c] relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.list.map((srv, idx) => (
            <div
              key={idx}
              onClick={() => onSelectService(srv.title)}
              className="group relative bg-[#13131a] border border-white/10 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 cursor-pointer flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {iconMap[srv.icon] || <Globe className="w-6 h-6 text-cyan-400" />}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {srv.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {srv.desc}
                </p>
              </div>

              <div className="flex items-center text-xs font-semibold text-cyan-400 group-hover:translate-x-1 transition-transform">
                <span>{t.inquiryBtn}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
