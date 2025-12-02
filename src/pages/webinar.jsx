import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import WebinarSignupForm from "../components/WebinarSignupForm";
import TrustLogos from "../components/TrustLogos";

const WebinarPage = () => {
  return (
    <>
      <SEO page="webinar" />
      <div className="min-h-screen bg-[#0a142f] text-white">
        <Header />
        <main>
          <section className="border-b border-[#1a2a4f] bg-[#0a142f] py-12">
            <div className="mx-auto max-w-5xl px-4">
              <h1 className="text-3xl font-semibold text-white">
                Webinar: Sicher investieren in Neubau Immobilien in Nordzypern.
              </h1>
              <p className="mt-4 text-base text-[#f5f1e8] leading-relaxed">
                Das Webinar richtet sich an Personen, die sich strukturiert mit den Chancen und Risiken von Neubau Immobilien in Nordzypern auseinandersetzen möchten. 
                Ziel ist es, eine fundierte Entscheidungsgrundlage zu schaffen.
              </p>
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div className="text-sm text-[#f5f1e8]">
                  <h2 className="text-lg font-semibold text-white mb-4">
                    Inhalte des Webinars.
                  </h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed">
                    <li>Überblick über den Standort Nordzypern und relevante Teilmärkte.</li>
                    <li>Struktur von Neubauprojekten und typische Phasen eines Investments.</li>
                    <li>Überblick zu rechtlichen und steuerlichen Rahmenbedingungen.</li>
                    <li>Beispiele aus realen Projekten von Rafael Constructions.</li>
                    <li>Hinweise zur Vorbereitung eines persönlichen Beratungsgesprächs.</li>
                  </ul>
                  <p className="mt-6 text-xs text-[#f5f1e8]/80 leading-relaxed">
                    Das Webinar ersetzt keine Rechts- oder Steuerberatung. 
                    Es bietet eine strukturierte Orientierung und ermöglicht, individuelle Fragen im Anschluss zu vertiefen.
                  </p>
                  <div className="mt-6 rounded-lg border border-[#1a2a4f] bg-[#1a2a4f]/80 p-4 text-xs text-[#f5f1e8]">
                    <div className="font-semibold text-[#d4af37] mb-1">Nächste Termine</div>
                    Nächste Termine finden in regelmäßigen Abständen statt. 
                    Nach Ihrer Eintragung erhalten Sie konkrete Vorschläge und Zugangsdaten per E-Mail.
                  </div>
                </div>
                <div>
                  <WebinarSignupForm />
                </div>
              </div>
            </div>
          </section>

          <TrustLogos />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default WebinarPage;
