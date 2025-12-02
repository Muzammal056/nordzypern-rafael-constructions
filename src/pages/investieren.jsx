import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import CTA from "../components/CTA";
import TrustLogos from "../components/TrustLogos";

const InvestierenPage = () => {
  return (
    <>
      <SEO page="investieren" />
      <div className="min-h-screen bg-[#0a142f] text-white">
        <Header />
        <main>
          <section className="border-b border-[#1a2a4f] bg-[#0a142f] py-12">
            <div className="mx-auto max-w-5xl px-4">
              <h1 className="text-3xl font-semibold text-white">
                Investieren in Neubau Immobilien in Nordzypern.
              </h1>
              <p className="mt-4 text-base text-[#f5f1e8] leading-relaxed">
                Viele deutschsprachige Anlegerinnen und Anleger richten den Blick auf Nordzypern, um ihr Immobilienportfolio zu erweitern. 
                Entscheidend sind eine fundierte Analyse, geeignete Partner vor Ort und eine klare Struktur des Investments.
              </p>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                <div className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm hover:border-[#d4af37]/50 transition-all">
                  <h2 className="text-base font-semibold text-white">Preis-Leistungs-Verhältnis</h2>
                  <p className="mt-2 text-xs text-[#f5f1e8] leading-relaxed">
                    Neubauprojekte in Nordzypern bieten im Vergleich zu vielen Märkten ein attraktives Verhältnis aus Kaufpreis, Lagequalität und Ausstattung. 
                    Dies eröffnet Spielräume für mittel- bis langfristige Wertentwicklung.
                  </p>
                </div>
                <div className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm hover:border-[#d4af37]/50 transition-all">
                  <h2 className="text-base font-semibold text-white">Ertrags- und Nutzungskonzepte</h2>
                  <p className="mt-2 text-xs text-[#f5f1e8] leading-relaxed">
                    Ob Eigennutzung, zeitweise Vermietung oder reines Kapitalanlageobjekt: 
                    Die Ausgestaltung des Nutzungskonzepts ist ein zentraler Hebel für Ertrag und Flexibilität.
                  </p>
                </div>
                <div className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm hover:border-[#d4af37]/50 transition-all">
                  <h2 className="text-base font-semibold text-white">Strukturierte Entscheidungsgrundlage</h2>
                  <p className="mt-2 text-xs text-[#f5f1e8] leading-relaxed">
                    Neben Lage und Objektqualität spielen rechtliche Rahmenbedingungen, steuerliche Aspekte und Finanzierungsfragen eine wichtige Rolle. 
                    Diese Punkte bereiten wir im persönlichen Gespräch und im Webinar transparent auf.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="border-b border-[#1a2a4f] bg-[#0a142f] py-12">
            <div className="mx-auto max-w-5xl px-4">
              <h2 className="text-2xl font-semibold text-white">
                Deutschland im Vergleich zu Nordzypern.
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm hover:border-[#d4af37]/50 transition-all">
                  <h3 className="text-base font-semibold text-white">Immobilienmarkt Deutschland</h3>
                  <p className="mt-2 text-xs text-[#f5f1e8] leading-relaxed">
                    In vielen Regionen Deutschlands sind Kaufpreise und Nebenkosten deutlich gestiegen. 
                    Gleichzeitig ist die Ertragslage angesichts höherer Finanzierungskosten und regulatorischer Anforderungen anspruchsvoller geworden.
                  </p>
                </div>
                <div className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm hover:border-[#d4af37]/50 transition-all">
                  <h3 className="text-base font-semibold text-white">Immobilienmarkt Nordzypern</h3>
                  <p className="mt-2 text-xs text-[#f5f1e8] leading-relaxed">
                    In Nordzypern ist das Preisniveau im Vergleich zu etablierten Märkten häufig noch niedriger, während touristische Nachfrage und Zuzug in vielen Regionen zunehmen. 
                    Dies kann zusätzliche Perspektiven für Wertentwicklung und Ertrag eröffnen.
                  </p>
                </div>
              </div>
              <p className="mt-6 text-xs text-[#f5f1e8]/70 leading-relaxed">
                Eine Investition in Nordzypern ersetzt keine individuelle Beratung. 
                Sie kann jedoch eine sinnvolle Ergänzung zu bestehenden Engagements in anderen Märkten sein, sofern sie sorgfältig vorbereitet und strukturiert wird.
              </p>
            </div>
          </section>

          <TrustLogos />

          <CTA
            title="Individuelle Fragen im persönlichen Gespräch klären."
            text="Wenn Sie konkrete Überlegungen zu einem Investment in Nordzypern haben, können wir in einem strukturierten Beratungsgespräch Ziele, Budget und passende Konzepte besprechen."
            buttonLabel="Beratung anfragen"
            href="/kontakt"
          />

          <CTA
            title="Strukturierter Überblick im Investment-Webinar."
            text="Im Webinar erhalten Sie einen kompakten Einstieg in den Standort Nordzypern, die Funktionsweise von Neubauprojekten und typische Entscheidungswege von Anlegerinnen und Anlegern."
            buttonLabel="Zum Webinar anmelden"
            href="/webinar"
          />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default InvestierenPage;
