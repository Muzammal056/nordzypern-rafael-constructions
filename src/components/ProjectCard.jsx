import React from "react";

const ProjectCard = ({ title, location, description, priceRange }) => {
  return (
    <article className="flex flex-col rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/60 p-5 hover:border-[#d4af37]/50 transition-all hover:shadow-lg">
      <div className="mb-3 h-40 w-full rounded-lg bg-gradient-to-br from-[#1a2a4f] to-[#0a142f] border border-[#1a2a4f]" aria-hidden="true" />
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <div className="mt-1 text-xs text-[#d4af37] font-medium">{location}</div>
      <p className="mt-2 flex-1 text-xs text-[#f5f1e8] leading-relaxed">{description}</p>
      <div className="mt-3 text-xs font-semibold text-[#d4af37]">
        Preisrahmen: {priceRange}
      </div>
      <a
        href="/kontakt"
        className="mt-4 inline-block text-xs font-semibold text-[#d4af37] hover:text-[#e8d08a] transition-colors"
      >
        Projektdetails anfragen →
      </a>
    </article>
  );
};

export default ProjectCard;
