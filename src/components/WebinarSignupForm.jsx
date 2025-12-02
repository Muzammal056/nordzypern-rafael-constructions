import React, { useState } from "react";
import { submitLead } from "../utils/apiClient";

const WebinarSignupForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interest: "Erstinformation",
    message: ""
  });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await submitLead({
        endpoint: "/api/webinar-signup",
        webhookUrl: process.env.REACT_APP_WEBHOOK_URL,
        payload: {
          type: "webinar_signup",
          ...formData,
          timestamp: new Date().toISOString(),
        },
      });

      setSubmitted(true);

      if (window.gtag) {
        window.gtag("event", "webinar_signup", {
          event_category: "lead_generation",
          event_label: "webinar_form",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setError(
        "Leider gab es ein technisches Problem. Bitte versuchen Sie es erneut oder melden Sie sich direkt per E-Mail."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#d4af37]/60 bg-[#1a2a4f] p-6 text-sm text-[#f5f1e8]">
        <div className="mb-2 text-lg font-semibold text-[#d4af37]">✓ Vielen Dank für Ihre Anmeldung</div>
        <p>Sie erhalten in Kürze eine Bestätigung mit allen Informationen zum Webinar per E-Mail.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 grid gap-4 rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm"
    >
      <div>
        <label className="block text-xs font-semibold text-[#f5f1e8] mb-1">
          Vor- und Nachname
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="mt-1 w-full rounded border border-[#1a2a4f] bg-[#0a142f] px-3 py-2 text-xs text-white outline-none focus:border-[#d4af37] transition-colors"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-[#f5f1e8] mb-1">
          E-Mail-Adresse
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="mt-1 w-full rounded border border-[#1a2a4f] bg-[#0a142f] px-3 py-2 text-xs text-white outline-none focus:border-[#d4af37] transition-colors"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-[#f5f1e8] mb-1">
          Investitionsinteresse
        </label>
        <select
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          className="mt-1 w-full rounded border border-[#1a2a4f] bg-[#0a142f] px-3 py-2 text-xs text-white outline-none focus:border-[#d4af37] transition-colors"
        >
          <option>Erstinformation</option>
          <option>Konkretes Projektinteresse</option>
          <option>Vergleich mit anderen Standorten</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-semibold text-[#f5f1e8] mb-1">
          Nachricht (optional)
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={3}
          className="mt-1 w-full rounded border border-[#1a2a4f] bg-[#0a142f] px-3 py-2 text-xs text-white outline-none focus:border-[#d4af37] transition-colors resize-none"
          placeholder="Zum Beispiel: Budgetrahmen, gewünschter Zeitraum, besondere Anforderungen."
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-2 inline-flex items-center justify-center rounded-full bg-[#d4af37] px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-[#0a142f] hover:bg-[#e8d08a] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
      >
        {loading ? "Wird gesendet..." : "Jetzt zum Webinar anmelden"}
      </button>
      {error && (
        <p className="mt-1 text-xs text-red-300">
          {error}
        </p>
      )}
      <p className="mt-1 text-[10px] text-[#f5f1e8]/70">
        Mit dem Absenden stimmen Sie zu, dass wir Ihre Angaben zur Vorbereitung und Durchführung des Webinars verarbeiten. Weitere Informationen finden Sie in der Datenschutzerklärung.
      </p>
    </form>
  );
};

export default WebinarSignupForm;
