import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import CTA from "../components/CTA";
import ProjectCard from "../components/ProjectCard";
import TestimonialSection from "../components/TestimonialSection";
import TrustLogos from "../components/TrustLogos";
import WebinarSignupForm from "../components/WebinarSignupForm";

const IndexPage = () => {
  return (
    <>
      <SEO page="index" />
      <div className="min-h-screen bg-[#0a142f] text-white">
        <Header />
        <main>
          <section className="border-b border-[#1a2a4f] bg-gradient-to-b from-[#0a142f] to-[#1a2a4f] py-16">
            <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:flex-row md:items-center">
              <div className="md:w-3/5">
                <h1 className="text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl text-white">
                  Neubau Immobilien in Nordzypern für anspruchsvolle Anlegerinnen und Anleger.
                </h1>
                <p className="mt-4 text-base text-[#f5f1e8] leading-relaxed">
                  Rafael Constructions begleitet deutschsprachige Kundinnen und Kunden bei der Auswahl, Planung und Umsetzung von Neubau Immobilien in Nordzypern. 
                  Im Fokus stehen Qualität, Rechtssicherheit und ein klar strukturierter Investitionsprozess.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 text-xs">
                  <span className="rounded-full border border-[#1a2a4f] bg-[#1a2a4f] px-4 py-2 text-[#d4af37]">
                    Steuerlich vorteilhafte Strukturen
                  </span>
                  <span className="rounded-full border border-[#1a2a4f] bg-[#1a2a4f] px-4 py-2 text-[#d4af37]">
                    Neubauprojekte mit moderner Architektur
                  </span>
                  <span className="rounded-full border border-[#1a2a4f] bg-[#1a2a4f] px-4 py-2 text-[#d4af37]">
                    Persönliche Beratung in deutscher Sprache
                  </span>
                </div>
              </div>
              <div className="md:w-2/5">
                <div className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm">
                  <h2 className="text-lg font-semibold text-white">
                    Interesse an Neubau Immobilien in Nordzypern.
                  </h2>
                  <p className="mt-2 text-xs text-[#f5f1e8]">
                    Tragen Sie sich ein, wenn Sie sich für aktuelle Projekte und das kostenlose Investment-Webinar interessieren. 
                    Sie erhalten eine Übersicht der nächsten Termine und ausgewählter Projekte.
                  </p>
                  <WebinarSignupForm />
                </div>
              </div>
            </div>
          </section>

          <section className="border-b border-[#1a2a4f] bg-[#0a142f] py-12">
            <div className="mx-auto max-w-6xl px-4">
              <h2 className="text-2xl font-semibold text-white">
                Ausgewählte Neubauprojekte in Nordzypern
              </h2>
              <p className="mt-2 text-sm text-[#f5f1e8]">
                Die folgenden Projekte stehen exemplarisch für die Ausrichtung von Rafael Constructions. 
                Konkrete Verfügbarkeiten, Grundrisse und Konditionen erläutern wir im persönlichen Gespräch.
              </p>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                <ProjectCard
                  title="Meerblick Apartments Esentepe"
                  location="Esentepe, Nordküste"
                  description="Moderne Apartments mit Blick auf das Mittelmeer, geeignet für Eigennutzung und langfristige Vermietung."
                  priceRange="ab ca. 180.000 EUR"
                />
                <ProjectCard
                  title="Townhouses nahe Kyrenia"
                  location="Raum Kyrenia"
                  description="Reihenhäuser in gewachsener Lage mit guter Anbindung, durchdachtem Grundriss und hochwertiger Ausstattung."
                  priceRange="ab ca. 260.000 EUR"
                />
                <ProjectCard
                  title="Resortanlage mit Service-Konzept"
                  location="Ostküste Nordzypern"
                  description="Anlage mit gemeinschaftlichen Einrichtungen und Serviceangebot, konzipiert für Ferienvermietung und Kapitalanlage."
                  priceRange="ab ca. 220.000 EUR"
                />
              </div>
            </div>
          </section>

          <section className="border-b border-[#1a2a4f] bg-[#0a142f] py-12">
            <div className="mx-auto max-w-6xl px-4">
              <h2 className="text-2xl font-semibold text-white">
                Warum Nordzypern ein Standort mit Perspektive ist
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm hover:border-[#d4af37]/50 transition-all">
                  <h3 className="text-base font-semibold text-white">Preisniveau und Entwicklung</h3>
                  <p className="mt-2 text-xs text-[#f5f1e8] leading-relaxed">
                    Im Vergleich zu vielen etablierten Mittelmeerstandorten bietet Nordzypern noch ein moderates Preisniveau bei gleichzeitig wachsender Nachfrage nach Wohn- und Ferienimmobilien.
                  </p>
                </div>
                <div className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm hover:border-[#d4af37]/50 transition-all">
                  <h3 className="text-base font-semibold text-white">Lage und Lebensqualität</h3>
                  <p className="mt-2 text-xs text-[#f5f1e8] leading-relaxed">
                    Angenehmes Klima, vielfältige Freizeitmöglichkeiten und eine entspannte Lebensweise machen Nordzypern für Eigennutzer und Auswandernde interessant.
                  </p>
                </div>
                <div className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm hover:border-[#d4af37]/50 transition-all">
                  <h3 className="text-base font-semibold text-white">Diversifikation des Immobilienportfolios</h3>
                  <p className="mt-2 text-xs text-[#f5f1e8] leading-relaxed">
                    Ein Engagement in Nordzypern kann ein bestehendes Immobilienportfolio regional diversifizieren und neue Renditequellen erschließen.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <TrustLogos />
          <TestimonialSection />

          <CTA
            title="Mehr erfahren im Investment-Webinar."
            text="Im strukturierten Webinar zeigen wir Schritt für Schritt, wie ein Investment in Neubau Immobilien in Nordzypern vorbereitet und umgesetzt werden kann. Die Teilnahme ist kostenfrei und unverbindlich."
            buttonLabel="Zum Webinar anmelden"
            href="/webinar"
          />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default IndexPage;
