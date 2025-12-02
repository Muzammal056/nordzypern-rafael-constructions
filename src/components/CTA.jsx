import React from "react";
import { Link } from "react-router-dom";

const CTA = ({ title, text, buttonLabel, href }) => {
  // Check if href is an external URL
  const isExternal = href && (href.startsWith('http://') || href.startsWith('https://'));
  
  const buttonClass = "mt-6 inline-block rounded-full bg-[#d4af37] px-6 py-3 text-xs font-semibold uppercase tracking-wide text-[#0a142f] hover:bg-[#e8d08a] transition-all shadow-lg hover:shadow-xl";
  
  return (
    <section className="bg-[#1a2a4f] py-12">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        <p className="mt-3 text-sm text-[#f5f1e8]">{text}</p>
        {isExternal ? (
          <a
            href={href}
            className={buttonClass}
            target="_blank"
            rel="noopener noreferrer"
          >
            {buttonLabel}
          </a>
        ) : (
          <Link
            to={href || '/'}
            className={buttonClass}
          >
            {buttonLabel}
          </Link>
        )}
      </div>
    </section>
  );
};

export default CTA;
