import React, { useState } from 'react';
import { Sparkles, Cpu, Check, ArrowRight, Loader2, Clock, ShieldCheck, Tag } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface AIEstimatorProps {
  lang: Language;
}

export const AIEstimator: React.FC<AIEstimatorProps> = ({ lang }) => {
  const t = translations[lang].estimator;

  const [projectType, setProjectType] = useState('Business Website');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['Buchungssystem', 'Mehrsprachigkeit']);
  const [budget, setBudget] = useState('3.000 € - 6.000 €');
  const [description, setDescription] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  const featureOptions = [
    'Buchungssystem', 'Mehrsprachigkeit (DE/EN/SQ)', 'KI-Chatbot', 'CRM / Kundenverwaltung', 
    'Zahlungsintegration', 'Blog / News', 'Animationen & Motion', 'Individuelles Design'
  ];

  const toggleFeature = (feat: string) => {
    if (selectedFeatures.includes(feat)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feat));
    } else {
      setSelectedFeatures([...selectedFeatures, feat]);
    }
  };

  const handleEstimate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/ai-estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectType,
          features: selectedFeatures,
          budget,
          description
        })
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult({
        summary: "Ihre Anforderungen wurden erfasst. Unser Expertenteam erstellt ein maßgeschneidertes Konzept.",
        estimatedWeeks: "2-3 Wochen",
        recommendedPackage: "Business Website",
        estimatedPrice: "ab 2.990 €",
        nextSteps: ["Erstgespräch", "Konzeption", "Umsetzung"]
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="estimator" className="py-24 bg-[#0d0d12] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-cyan-500/20">
            <Cpu className="w-3.5 h-3.5 animate-pulse" />
            {t.tag}
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            {t.title}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <form onSubmit={handleEstimate} className="lg:col-span-7 bg-[#13131a] border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">{t.typeLabel}</label>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500"
              >
                <option value="Landingpage">Landingpage (1 Seite)</option>
                <option value="Business Website">Business Website (Mehrere Seiten)</option>
                <option value="Premium Website">Premium Website & Buchungssystem</option>
                <option value="Enterprise AI App">Enterprise App & KI-Lösung</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-3">{t.featuresLabel}</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {featureOptions.map((feat, idx) => {
                  const isSelected = selectedFeatures.includes(feat);
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleFeature(feat)}
                      className={`px-4 py-3 rounded-xl border text-xs font-medium cursor-pointer transition-all flex items-center justify-between ${
                        isSelected 
                          ? 'bg-cyan-500/10 border-cyan-500 text-cyan-300' 
                          : 'bg-white/[0.02] border-white/10 text-slate-400 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      <span>{feat}</span>
                      {isSelected && <Check className="w-4 h-4 text-cyan-400" />}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">{t.budgetLabel}</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500"
              >
                <option value="1.000 € - 2.500 €">1.000 € - 2.500 €</option>
                <option value="2.500 € - 5.000 €">2.500 € - 5.000 €</option>
                <option value="5.000 € - 10.000 €">5.000 € - 10.000 €</option>
                <option value="10.000 €+">10.000 €+ (Enterprise)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">{t.descLabel}</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Z.B. Wir benötigen eine neue Website für unsere Autovermietung mit Online-Buchung..."
                className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-base shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {t.analyzing}
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  {t.submit}
                </>
              )}
            </button>
          </form>

          {/* Results Output */}
          <div className="lg:col-span-5">
            <div className="bg-[#13131a] border border-cyan-500/30 rounded-3xl p-8 shadow-2xl relative">
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none" />

              <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
                <Sparkles className="w-4 h-4" />
                {t.resultBadge}
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">{t.resultTitle}</h3>

              {result ? (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <p className="text-slate-300 text-sm leading-relaxed bg-white/[0.03] p-4 rounded-2xl border border-white/5">
                    "{result.summary}"
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                        <Clock className="w-4 h-4 text-cyan-400" />
                        {t.duration}
                      </div>
                      <div className="text-lg font-bold text-white">{result.estimatedWeeks}</div>
                    </div>
                    <div className="bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                        <Tag className="w-4 h-4 text-emerald-400" />
                        {t.price}
                      </div>
                      <div className="text-lg font-bold text-cyan-400">{result.estimatedPrice}</div>
                    </div>
                  </div>

                  <div className="bg-cyan-500/10 border border-cyan-500/20 p-4 rounded-2xl">
                    <div className="text-xs text-cyan-400 font-semibold uppercase tracking-wider mb-1">{t.package}</div>
                    <div className="text-lg font-bold text-white">{result.recommendedPackage}</div>
                  </div>

                  {result.nextSteps && (
                    <div>
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">{t.nextSteps}</div>
                      <ul className="space-y-2">
                        {result.nextSteps.map((step: string, sIdx: number) => (
                          <li key={sIdx} className="flex items-center text-xs text-slate-300">
                            <div className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mr-2.5 font-bold">
                              {sIdx + 1}
                            </div>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-16 text-slate-500">
                  <Cpu className="w-12 h-12 mx-auto mb-4 opacity-40 animate-pulse" />
                  <p className="text-sm">{t.placeholderDesc}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
