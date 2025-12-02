import React from "react";

const TestimonialSection = () => {
  return (
    <section className="bg-[#0a142f] py-12">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-center text-2xl font-semibold text-white">
          Erfahrungen unserer Kundinnen und Kunden
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <figure className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/70 p-5 text-sm text-[#f5f1e8] hover:border-[#d4af37]/50 transition-all">
            <div className="mb-3 text-2xl text-[#d4af37]">"</div>
            <blockquote className="leading-relaxed">
              Wir haben über Rafael Constructions unser Neubauapartment in Esentepe erworben. Die Beratung war transparent, die Abläufe waren klar und die Fragen wurden zuverlässig beantwortet.
            </blockquote>
            <figcaption className="mt-4 text-xs font-medium text-[#d4af37]">
              Familie Klein, München
            </figcaption>
          </figure>
          <figure className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/70 p-5 text-sm text-[#f5f1e8] hover:border-[#d4af37]/50 transition-all">
            <div className="mb-3 text-2xl text-[#d4af37]">"</div>
            <blockquote className="leading-relaxed">
              Für unser Investment war uns Rechtssicherheit besonders wichtig. Die Unterlagen, Erläuterungen und die Betreuung durch das deutschsprachige Team waren überzeugend.
            </blockquote>
            <figcaption className="mt-4 text-xs font-medium text-[#d4af37]">
              Dr. Weber, Frankfurt am Main
            </figcaption>
          </figure>
          <figure className="rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/70 p-5 text-sm text-[#f5f1e8] hover:border-[#d4af37]/50 transition-all">
            <div className="mb-3 text-2xl text-[#d4af37]">"</div>
            <blockquote className="leading-relaxed">
              Die Kombination aus Lage, Ausstattung und Renditepotenzial der Projekte in Nordzypern hat uns überzeugt. Rafael Constructions war ein verlässlicher Ansprechpartner vor Ort.
            </blockquote>
            <figcaption className="mt-4 text-xs font-medium text-[#d4af37]">
              Sabine und Thomas M., Hamburg
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
