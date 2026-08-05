import React from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface PricingProps {
  lang: Language;
  onSelectPlan: (planName: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ lang, onSelectPlan }) => {
  const t = translations[lang].pricing;

  return (
    <section id="pricing" className="py-24 bg-[#0a0a0c] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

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

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {t.plans.map((plan, idx) => {
            const isPopular = idx === 1;
            return (
              <div
                key={idx}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  isPopular 
                    ? 'bg-gradient-to-b from-[#181824] to-[#13131a] border-2 border-cyan-500 shadow-2xl shadow-cyan-500/20' 
                    : 'bg-[#13131a] border border-white/10 hover:border-white/20'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs uppercase tracking-wider px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {t.popular}
                  </div>
                )}

                <div>
                  <div className="text-xl font-bold text-white mb-2">{plan.name}</div>
                  <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{plan.desc}</p>

                  <div className="flex items-baseline mb-6 pb-6 border-b border-white/10">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-slate-400 text-sm ml-2">/ {plan.period}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start text-sm text-slate-300">
                        <div className="w-5 h-5 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0 mr-3 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full py-4 rounded-2xl font-semibold text-sm transition-all shadow-lg flex items-center justify-center gap-2 ${
                    isPopular
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyan-500/25 hover:scale-[1.02]'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                  }`}
                >
                  {t.chooseBtn}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Quote Notice */}
        <div className="text-center mb-12">
          <p className="text-slate-400 text-sm italic bg-white/[0.02] border border-white/5 py-4 px-6 rounded-2xl max-w-2xl mx-auto">
            "{t.quoteNotice}"
          </p>
        </div>

        {/* Custom Solution Banner */}
        <div className="bg-gradient-to-r from-[#181824] via-[#13131a] to-[#181824] border border-white/10 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">{t.customTitle}</h3>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl">{t.customDesc}</p>
          </div>
          <button
            onClick={() => onSelectPlan('Individuelle Enterprise-Lösung')}
            className="px-8 py-4 rounded-2xl bg-white hover:bg-slate-100 text-[#0a0a0c] font-bold text-sm transition-all shadow-xl whitespace-nowrap"
          >
            {t.customBtn}
          </button>
        </div>
      </div>
    </section>
  );
};
