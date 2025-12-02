import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

const Header = () => {
  return (
    <header className="w-full border-b border-[#1a2a4f] bg-[#0a142f]/95 backdrop-blur-sm sticky top-0 z-50 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex font-medium">
          <Link to="/" className="hover:text-[#d4af37] transition-colors">Start</Link>
          <Link to="/investieren" className="hover:text-[#d4af37] transition-colors">Investieren</Link>
          <Link to="/projekte" className="hover:text-[#d4af37] transition-colors">Projekte</Link>
          <Link to="/webinar" className="hover:text-[#d4af37] transition-colors">Webinar</Link>
          <Link to="/blog" className="hover:text-[#d4af37] transition-colors">Blog</Link>
          <Link to="/ueber-uns" className="hover:text-[#d4af37] transition-colors">Über uns</Link>
          <Link to="/kontakt" className="hover:text-[#d4af37] transition-colors">Kontakt</Link>
        </nav>
        <div className="hidden md:block">
          <Link
            to="/webinar"
            className="rounded-full border border-[#d4af37] px-4 py-1.5 text-xs font-semibold tracking-wide uppercase text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0a142f] transition-all"
          >
            Kostenloses Webinar
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
