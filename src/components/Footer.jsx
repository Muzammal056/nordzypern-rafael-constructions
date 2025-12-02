import React from "react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="relative w-full border-t border-[#1a2a4f] bg-[#0a142f] text-[#f5f1e8]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs md:flex-row md:items-center md:justify-between">
        <div>
          <Logo className="mb-2" />
          <div className="text-[#d4af37]">Neubau Immobilien Nordzypern</div>
        </div>
        <div className="flex flex-wrap gap-4 font-medium">
          <a href="/kontakt" className="hover:text-[#d4af37] transition-colors">Kontakt</a>
          <a href="/kontakt#impressum" className="hover:text-[#d4af37] transition-colors">Impressum</a>
          <a href="/kontakt#datenschutz" className="hover:text-[#d4af37] transition-colors">Datenschutz</a>
        </div>
        <div className="text-[10px] md:text-xs text-[#f5f1e8]/70">
          © {new Date().getFullYear()} Rafael Constructions. Alle Rechte vorbehalten.
        </div>
      </div>
      {/* Logo watermark bottom-right */}
      <div className="absolute bottom-4 right-4 opacity-10">
        <Logo />
      </div>
    </footer>
  );
};

export default Footer;
