import React from "react";
import { Link } from "react-router-dom";

const BlogCard = ({ title, excerpt, href, date }) => {
  // Check if href is an external URL
  const isExternal = href && (href.startsWith('http://') || href.startsWith('https://'));
  
  const linkClass = "mt-4 text-xs font-semibold text-[#d4af37] hover:text-[#e8d08a] transition-colors";
  
  return (
    <article className="flex flex-col rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/70 p-5 hover:border-[#d4af37]/50 transition-all">
      <div className="text-[10px] uppercase tracking-wide text-[#d4af37] font-medium">
        {date}
      </div>
      <h3 className="mt-2 text-base font-semibold text-white">{title}</h3>
      <p className="mt-2 flex-1 text-xs text-[#f5f1e8] leading-relaxed">{excerpt}</p>
      {isExternal ? (
        <a
          href={href}
          className={linkClass}
          target="_blank"
          rel="noopener noreferrer"
        >
          Beitrag lesen →
        </a>
      ) : (
        <Link
          to={href || '/'}
          className={linkClass}
        >
          Beitrag lesen →
        </Link>
      )}
    </article>
  );
};

export default BlogCard;
