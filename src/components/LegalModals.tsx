import React from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { Language } from '../types';

interface LegalModalsProps {
  type: 'privacy' | 'imprint' | 'terms' | null;
  onClose: () => void;
  lang: Language;
}

export const LegalModals: React.FC<LegalModalsProps> = ({ type, onClose, lang }) => {
  if (!type) return null;

  const content = {
    de: {
      imprint: {
        title: "Impressum",
        subtitle: "Angaben gemäß § 5 TMG",
        company: "Nova AI Studio",
        address: "Inhaber: Margil Mollaj\nLyserstraße 28\n22761 Hamburg, Deutschland",
        rep: "Vertreten durch: Margil Mollaj",
        contact: "Kontakt: E-Mail: info@novaaistudio.de",
        vat: "Umsatzsteuer-ID: In Beantragung / Kleinunternehmerregelung"
      },
      privacy: {
        title: "Datenschutzerklärung (DSGVO)",
        p1: "Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Verantwortlich für die Datenverarbeitung ist Nova AI Studio, Inhaber Margil Mollaj, Lyserstraße 28, 22761 Hamburg. E-Mail: info@novaaistudio.de.",
        p2: "Soweit auf unseren Seiten personenbezogene Daten erhoben werden, erfolgt dies stets auf freiwilliger Basis. Ihre Daten werden ohne Ihre ausdrückliche Zustimmung nicht an Dritte weitergegeben.",
        p3: "Wir weisen darauf hin, dass die Datenübertragung im Internet Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich."
      },
      terms: {
        title: "Allgemeine Geschäftsbedingungen (AGB)",
        p1: "1. Geltungsbereich: Für alle Verträge zwischen Nova AI Studio (Inhaber: Margil Mollaj) und unseren Kunden gelten ausschließlich diese AGB.",
        p2: "2. Leistungsumfang: Wir erstellen maßgeschneiderte Webanwendungen, KI-Lösungen und Buchungssysteme gem. individueller Leistungsbeschreibung.",
        p3: "3. Gewährleistung & Haftung: Wir garantieren höchste Code-Qualität und professionelle Umsetzung nach aktuellen Industriestandards."
      }
    },
    en: {
      imprint: {
        title: "Imprint",
        subtitle: "Information according to § 5 TMG",
        company: "Nova AI Studio",
        address: "Owner: Margil Mollaj\nLyserstraße 28\n22761 Hamburg, Germany",
        rep: "Represented by: Margil Mollaj",
        contact: "Contact: Email: info@novaaistudio.de",
        vat: "VAT ID: Pending / Small business exemption"
      },
      privacy: {
        title: "Privacy Policy (GDPR)",
        p1: "We take the protection of your personal data very seriously. Responsible for data processing is Nova AI Studio, Owner Margil Mollaj, Lyserstraße 28, 22761 Hamburg, Germany. Email: info@novaaistudio.de.",
        p2: "Insofar as personal data is collected on our pages, this is always done on a voluntary basis. Your data will not be passed on to third parties without your explicit consent.",
        p3: "We point out that data transmission on the Internet can have security gaps. Complete protection of data against access by third parties is not possible."
      },
      terms: {
        title: "Terms and Conditions",
        p1: "1. Scope: These Terms and Conditions apply exclusively to all contracts between Nova AI Studio (Owner: Margil Mollaj) and our clients.",
        p2: "2. Scope of Services: We create custom web applications, AI solutions, and booking systems according to individual service descriptions.",
        p3: "3. Warranty & Liability: We guarantee highest code quality and professional execution according to current industry standards."
      }
    },
    sq: {
      imprint: {
        title: "Imprinti",
        subtitle: "Informacioni sipas § 5 TMG",
        company: "Nova AI Studio",
        address: "Pronar: Margil Mollaj\nLyserstraße 28\n22761 Hamburg, Gjermani",
        rep: "Përfaqësuar nga: Margil Mollaj",
        contact: "Kontakt: Email: info@novaaistudio.de",
        vat: "ID e TVSH-së: Në pritje / Përjashtim i bizneseve të vogla"
      },
      privacy: {
        title: "Politika e Privatësisë (GDPR)",
        p1: "Ne e marrim shumë seriozisht mbrojtjen e të dhënave tuaja personale. Përgjegjës për përpunimin e të dhënave është Nova AI Studio, Pronar Margil Mollaj, Lyserstraße 28, 22761 Hamburg, Gjermani. Email: info@novaaistudio.de.",
        p2: "Për aq sa të dhënat personale mblidhen në faqet tona, kjo bëhet gjithmonë mbi baza vullnetare. Të dhënat tuaja nuk do t'i kalojnë palëve të treta pa pëlqimin tuaj të shprehur.",
        p3: "Theksojmë se transmetimi i të dhënave në internet mund të ketë boshllëqe sigurie. Mbrojtja e plotë e të dhënave kundër aksesit nga palët e treta nuk është e mundur."
      },
      terms: {
        title: "Kushtet e Shërbimit",
        p1: "1. Fusha e Zbatimit: Këto kushte zbatohen ekskluzivisht për të gjitha kontratat midis Nova AI Studio (Pronar: Margil Mollaj) dhe klientëve tanë.",
        p2: "2. Fusha e Shërbimeve: Ne krijojmë aplikacione ueb të personalizuara, zgjidhje AI dhe sisteme rezervimi sipas përshkrimeve individuale të shërbimit.",
        p3: "3. Garancia & Përgjegjësia: Ne garantojmë cilësi më të lartë të kodit dhe ekzekutim profesional sipas standardeve aktuale të industrisë."
      }
    }
  }[lang];

  const current = content[type];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#13131a] border border-white/10 rounded-3xl max-w-2xl w-full p-8 shadow-2xl relative max-h-[80vh] overflow-y-auto text-white">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/5 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'imprint' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-1">{current.title}</h2>
            <p className="text-sm text-cyan-400 font-medium">{(current as any).subtitle}</p>
            <div className="text-sm text-slate-300 space-y-2 pt-2">
              <p className="font-bold text-white text-base">{(current as any).company}</p>
              <p>{(current as any).address}</p>
              <p>{(current as any).rep}</p>
              <p>{(current as any).contact}</p>
              <p>{(current as any).vat}</p>
            </div>
          </div>
        )}

        {type === 'privacy' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-4">{current.title}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{(current as any).p1}</p>
            <p className="text-sm text-slate-300 leading-relaxed">{(current as any).p2}</p>
            <p className="text-sm text-slate-300 leading-relaxed">{(current as any).p3}</p>
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-4">{current.title}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{(current as any).p1}</p>
            <p className="text-sm text-slate-300 leading-relaxed">{(current as any).p2}</p>
            <p className="text-sm text-slate-300 leading-relaxed">{(current as any).p3}</p>
          </div>
        )}
      </div>
    </div>
  );
};
