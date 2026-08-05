import React from 'react';
import { CheckCircle2, Code2, Cpu, ShieldCheck, Zap } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface AboutProps {
  lang: Language;
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const t = translations[lang].about;

  return (
    <section id="about" className="py-24 bg-[#0d0d12] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Visual card / image simulation */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl opacity-20 blur-2xl" />
            <div className="relative bg-[#13131a] border border-white/10 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-xs text-slate-400 font-mono">nova-core-v3.0.ts</span>
              </div>

              <div className="space-y-4 font-mono text-xs sm:text-sm text-slate-300">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-3">
                  <Code2 className="w-5 h-5 text-cyan-400 shrink-0" />
                  <span>Architecture: React 19 + TypeScript + Tailwind</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-3">
                  <Cpu className="w-5 h-5 text-blue-400 shrink-0" />
                  <span>AI Engine: Gemini 2.5 Flash & Automation APIs</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Compliance: 100% DSGVO & Security Audited</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">{t.standardLabel}</span>
                  <span className="text-lg font-bold text-white">{t.valueLabel}</span>
                </div>
                <div className="px-4 py-2 rounded-xl bg-cyan-500/10 text-cyan-400 font-semibold text-xs border border-cyan-500/20">
                  {t.eliteBadge}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Text content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-cyan-500/20">
              {t.tag}
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 tracking-tight leading-tight">
              {t.title}
            </h2>

            <p className="text-slate-400 text-base sm:text-lg mb-6 leading-relaxed">
              {t.desc1}
            </p>

            <p className="text-slate-400 text-base mb-8 leading-relaxed">
              {t.desc2}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-1" />
                <span className="text-sm font-medium text-slate-200">{t.item1}</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-1" />
                <span className="text-sm font-medium text-slate-200">{t.item2}</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-1" />
                <span className="text-sm font-medium text-slate-200">{t.item3}</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-1" />
                <span className="text-sm font-medium text-slate-200">{t.item4}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
