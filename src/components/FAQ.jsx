import React from "react";
import faqData from "../content/faq.json";

const FAQ = () => {
  return (
    <section className="bg-[#0a142f] py-12">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-2xl font-semibold text-white">
          Häufige Fragen zu Immobilien und Investieren in Nordzypern
        </h2>
        <div className="mt-6 space-y-4">
          {faqData.map((item) => (
            <details
              key={item.question}
              className="rounded-lg border border-[#1a2a4f] bg-[#1a2a4f]/70 p-4 text-sm text-[#f5f1e8] hover:border-[#d4af37]/50 transition-all"
            >
              <summary className="cursor-pointer text-sm font-semibold text-white hover:text-[#d4af37] transition-colors">
                {item.question}
              </summary>
              <p className="mt-3 text-xs text-[#f5f1e8] leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
