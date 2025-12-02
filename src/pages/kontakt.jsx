import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { submitLead } from "../utils/apiClient";

const KontaktPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await submitLead({
        endpoint: "/api/contact",
        webhookUrl: process.env.REACT_APP_WEBHOOK_URL,
        payload: {
          type: "contact_inquiry",
          ...formData,
          timestamp: new Date().toISOString(),
        },
      });

      setSubmitted(true);

      if (window.gtag) {
        window.gtag("event", "contact_form", {
          event_category: "lead_generation",
          event_label: "contact_form",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setError(
        "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch."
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

  return (
    <>
      <SEO page="kontakt" />
      <div className="min-h-screen bg-[#0a142f] text-white">
        <Header />
        <main>
          <section className="border-b border-[#1a2a4f] bg-[#0a142f] py-12">
            <div className="mx-auto max-w-4xl px-4">
              <h1 className="text-3xl font-semibold text-white">Kontakt aufnehmen.</h1>
              <p className="mt-4 text-base text-[#f5f1e8]">
                Wenn Sie Fragen zu Neubau Immobilien, konkreten Projekten oder dem Investment-Webinar haben, können Sie uns über das folgende Formular erreichen.
              </p>
              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#d4af37]/60 bg-[#1a2a4f] p-6 text-sm text-[#f5f1e8]">
                  <div className="mb-2 text-lg font-semibold text-[#d4af37]">✓ Vielen Dank für Ihre Nachricht</div>
                  <p>Wir werden uns in Kürze bei Ihnen melden.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 grid gap-4 rounded-xl border border-[#1a2a4f] bg-[#1a2a4f]/80 p-5 text-sm">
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
                      Telefonnummer (optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-1 w-full rounded border border-[#1a2a4f] bg-[#0a142f] px-3 py-2 text-xs text-white outline-none focus:border-[#d4af37] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#f5f1e8] mb-1">
                      Anliegen
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      required
                      className="mt-1 w-full rounded border border-[#1a2a4f] bg-[#0a142f] px-3 py-2 text-xs text-white outline-none focus:border-[#d4af37] transition-colors resize-none"
                      placeholder="Zum Beispiel: Interesse an bestimmten Projekten, Wunsch nach Beratung oder Fragen zum Webinar."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 inline-flex items-center justify-center rounded-full bg-[#d4af37] px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-[#0a142f] hover:bg-[#e8d08a] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                  >
                    {loading ? "Wird gesendet..." : "Nachricht senden"}
                  </button>
                  {error && (
                    <p className="text-xs text-red-300">
                      {error}
                    </p>
                  )}
                  <p className="mt-1 text-[10px] text-[#f5f1e8]/70">
                    Mit dem Absenden stimmen Sie zu, dass wir Ihre Angaben zur Bearbeitung Ihrer Anfrage verarbeiten. 
                    Weitere Hinweise finden Sie in der Datenschutzerklärung.
                  </p>
                </form>
              )}
            </div>
          </section>

          <section id="impressum" className="border-b border-[#1a2a4f] bg-[#0a142f] py-10">
            <div className="mx-auto max-w-4xl px-4 text-xs text-[#f5f1e8]">
              <h2 className="text-base font-semibold text-white mb-3">Impressum</h2>
              <p className="leading-relaxed">
                Verantwortlich für den Inhalt dieser Seite ist Rafael Constructions. 
                Die vollständigen Angaben zum Unternehmen, zur Vertretungsberechtigung und zur Anschrift werden hier ergänzt, 
                sobald die finalen Unternehmensdaten vorliegen.
              </p>
            </div>
          </section>

          <section id="datenschutz" className="bg-[#0a142f] py-10">
            <div className="mx-auto max-w-4xl px-4 text-xs text-[#f5f1e8]">
              <h2 className="text-base font-semibold text-white mb-3">Datenschutzhinweise</h2>
              <p className="leading-relaxed">
                Die Verarbeitung personenbezogener Daten erfolgt im Rahmen der gesetzlichen Vorgaben. 
                Detaillierte Informationen zu Art, Umfang und Zweck der Datenverarbeitung sowie zu Ihren Rechten werden in einer eigenständigen Datenschutzerklärung dargestellt.
              </p>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default KontaktPage;
