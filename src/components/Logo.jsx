import React from "react";

const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#d4af37]">
        <span className="text-lg font-bold text-[#0a142f]">RC</span>
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-semibold tracking-wide text-white">
          Rafael Constructions
        </span>
        <span className="text-xs text-[#d4af37]">
          Neubau Immobilien Nordzypern
        </span>
      </div>
    </div>
  );
};

export default Logo;

