import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import TestimonialSection from "../components/TestimonialSection";
import TrustLogos from "../components/TrustLogos";

const UeberUnsPage = () => {
  return (
    <>
      <SEO page="ueber-uns" />
      <div className="min-h-screen bg-[#0a142f] text-white">
        <Header />
        <main>
          <section className="border-b border-[#1a2a4f] bg-[#0a142f] py-12">
            <div className="mx-auto max-w-5xl px-4">
              <h1 className="text-3xl font-semibold text-white">
                Rafael Constructions – We Trust in Quality.
              </h1>
              <p className="mt-4 text-base text-[#f5f1e8] leading-relaxed">
                Rafael Constructions begleitet deutschsprachige Anlegerinnen und Anleger bei der Realisierung von Neubau Immobilienprojekten in Nordzypern. 
                Im Mittelpunkt stehen sorgfältige Projektplanung, nachvollziehbare Entscheidungsgrundlagen und eine transparente Kommunikation.
              </p>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm hover:border-[#d4af37]/50 transition-all">
                  <h2 className="text-base font-semibold text-white">Anspruch an Qualität.</h2>
                  <p className="mt-2 text-xs text-[#f5f1e8] leading-relaxed">
                    Qualität zeigt sich in der Kombination aus Lage, Architektur, Ausführung und Betreuung. 
                    Wir legen Wert darauf, dass Projekte nicht nur auf dem Papier, sondern auch im Alltag überzeugen.
                  </p>
                </div>
                <div className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm hover:border-[#d4af37]/50 transition-all">
                  <h2 className="text-base font-semibold text-white">Verlässliche Ansprechpartner.</h2>
                  <p className="mt-2 text-xs text-[#f5f1e8] leading-relaxed">
                    Für deutschsprachige Kundinnen und Kunden ist es wichtig, auch vor Ort Ansprechpersonen zu haben, die Prozesse erklären und Entscheidungen begleiten. 
                    Diesen Anspruch nehmen wir ernst.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <TrustLogos />
          <TestimonialSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default UeberUnsPage;
