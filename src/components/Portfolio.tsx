import React, { useState } from 'react';
import { ExternalLink, Sparkles, CheckCircle2, Clock, Award, X } from 'lucide-react';
import { Language, Project } from '../types';
import { translations } from '../translations';

interface PortfolioProps {
  lang: Language;
  projects: Project[];
}

export const Portfolio: React.FC<PortfolioProps> = ({ lang, projects }) => {
  const t = translations[lang].portfolio;
  const localizedProjects = translations[lang].projectsList || projects;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="py-24 bg-[#0d0d12] relative overflow-hidden border-t border-white/5">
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {localizedProjects.map((proj) => (
            <div
              key={proj.id}
              className="bg-[#13131a] border border-white/10 rounded-3xl overflow-hidden group hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13131a] via-transparent to-black/30" />
                  
                  {proj.id === 'brija' ? (
                    <div className="absolute top-4 left-4 bg-cyan-500 text-white font-bold text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      {t.featuredBadge}
                    </div>
                  ) : (
                    <div className="absolute top-4 left-4 bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold text-xs px-3 py-1.5 rounded-full shadow-lg backdrop-blur-md">
                      {t.conceptBadge}
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-cyan-400 border border-white/10">
                      {proj.category}
                    </span>
                    <span className="text-xs text-slate-300 font-medium bg-black/60 px-3 py-1 rounded-full backdrop-blur-md">
                      {proj.client}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {proj.description}
                  </p>

                  <div className="space-y-2 mb-6 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                    <div className="flex items-center text-xs text-emerald-400 gap-2 font-medium">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{proj.results}</span>
                    </div>
                    <div className="flex items-center text-xs text-slate-400 gap-2">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>{t.devTimeUnit} {proj.duration}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {proj.tags.map((tag, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-white/5 text-xs text-slate-300 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <button
                  onClick={() => setSelectedProject(proj)}
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold border border-white/10 transition-all text-center"
                >
                  {t.viewProject}
                </button>
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white text-xs font-semibold shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t.visitSite}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#13131a] border border-white/10 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-72">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#13131a] via-transparent to-transparent" />
            </div>

            <div className="p-8">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                  {selectedProject.category}
                </span>
                <span className="text-xs text-slate-400">{t.clientLabel} {selectedProject.client}</span>
              </div>

              <h3 className="text-3xl font-extrabold text-white mb-4">{selectedProject.title}</h3>
              <p className="text-slate-300 text-base leading-relaxed mb-6">{selectedProject.description}</p>

              <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/5 space-y-3 mb-6">
                <div className="text-sm font-semibold text-white">{t.kpiTitle}</div>
                <div className="text-sm text-emerald-400 font-medium flex items-center gap-2">
                  <Award className="w-5 h-5 shrink-0" />
                  <span>{selectedProject.results}</span>
                </div>
                <div className="text-xs text-slate-400">{t.durationLabel} {selectedProject.duration}</div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
                >
                  {t.close}
                </button>
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 flex items-center gap-2"
                >
                  {t.openLive} <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
