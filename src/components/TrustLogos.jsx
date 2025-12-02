import React from "react";

const TrustLogos = () => {
  return (
    <section className="bg-[#1a2a4f] py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 md:flex-row md:justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#d4af37]">
          Ausgewählte Partner und Mitgliedschaften
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-[10px] text-[#f5f1e8]">
          <span className="rounded border border-[#1a2a4f] bg-[#0a142f] px-4 py-2 hover:border-[#d4af37] transition-colors">
            TÜV Nord (Qualitätssicherung)
          </span>
          <span className="rounded border border-[#1a2a4f] bg-[#0a142f] px-4 py-2 hover:border-[#d4af37] transition-colors">
            Cyprus Property Union
          </span>
          <span className="rounded border border-[#1a2a4f] bg-[#0a142f] px-4 py-2 hover:border-[#d4af37] transition-colors">
            German Business Association Cyprus
          </span>
        </div>
      </div>
    </section>
  );
};

export default TrustLogos;
