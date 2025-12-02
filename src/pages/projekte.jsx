import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import ProjectCard from "../components/ProjectCard";
import CTA from "../components/CTA";

const ProjektePage = () => {
  return (
    <>
      <SEO page="projekte" />
      <div className="min-h-screen bg-[#0a142f] text-white">
        <Header />
        <main>
          <section className="border-b border-[#1a2a4f] bg-[#0a142f] py-12">
            <div className="mx-auto max-w-6xl px-4">
              <h1 className="text-3xl font-semibold text-white">
                Auswahl an Neubauprojekten in Nordzypern.
              </h1>
              <p className="mt-4 text-base text-[#f5f1e8]">
                Die nachfolgenden Projekte dienen als beispielhafte Übersicht. 
                Verfügbarkeiten, konkrete Grundrisse und detaillierte Wirtschaftlichkeitsbetrachtungen besprechen wir im persönlichen Austausch.
              </p>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                <ProjectCard
                  title="Meerblick Apartments Esentepe"
                  location="Esentepe, Nordküste"
                  description="Apartmentanlage mit gemeinschaftlichem Poolbereich und direktem Blick auf das Meer. Geeignet für Eigennutzung und Vermietung."
                  priceRange="ab ca. 180.000 EUR"
                />
                <ProjectCard
                  title="Townhouses nahe Kyrenia"
                  location="Raum Kyrenia"
                  description="Reihenhäuser mit Gartenanteil in der Nähe einer gewachsenen Infrastruktur und guter Erreichbarkeit des Stadtzentrums."
                  priceRange="ab ca. 260.000 EUR"
                />
                <ProjectCard
                  title="Resortanlage Ostküste"
                  location="Ostküste Nordzypern"
                  description="Projekt mit Service-Komponenten und gemeinschaftlichen Einrichtungen, konzipiert für Ferienvermietung und Kapitalanlage."
                  priceRange="ab ca. 220.000 EUR"
                />
                <ProjectCard
                  title="Villa-Projekt in Hanglage"
                  location="Hanglage mit Meerblick"
                  description="Geplant ist eine kleine Anzahl freistehender Villen mit individuellem Grundriss und großzügigen Terrassenflächen."
                  priceRange="ab ca. 450.000 EUR"
                />
                <ProjectCard
                  title="Apartmentensemble für Langzeitmiete"
                  location="Stadtnähe"
                  description="Wohnanlage mit Fokus auf mittelfristige und langfristige Vermietung, beispielsweise für Berufstätige und Studierende."
                  priceRange="ab ca. 190.000 EUR"
                />
                <ProjectCard
                  title="Kompakte Einheiten für Einsteiger"
                  location="verschiedene Lagen"
                  description="Ausgewählte kompaktere Einheiten, die einen ersten Einstieg in den Markt ermöglichen können."
                  priceRange="ab ca. 140.000 EUR"
                />
              </div>
            </div>
          </section>

          <CTA
            title="Projektdetails und Verfügbarkeiten anfordern."
            text="Gerne stellen wir Ihnen zu ausgewählten Projekten detaillierte Unterlagen zur Verfügung und besprechen, welche Optionen zu Ihren Zielen passen."
            buttonLabel="Kontakt aufnehmen"
            href="/kontakt"
          />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ProjektePage;
