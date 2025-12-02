# Nordzypern.de - Rafael Constructions Website

## Projektübersicht

Diese Website positioniert Rafael Constructions als führende deutschsprachige Quelle für Neubau Immobilieninvestitionen in Nordzypern. Die Website kombiniert SEO-Sichtbarkeit mit starken Conversion-Funnels (Webinar-Anmeldungen und Kontaktanfragen).

## Technischer Stack

- **Framework**: React mit JSX
- **Styling**: Tailwind CSS
- **Design**: Modulares, komponentenbasiertes Design
- **SEO**: Zentralisierte Meta-Daten in `/config/meta.json`

## Projektstruktur

```
nordzypern_cursor_template/
├── config/
│   └── meta.json              # SEO Meta-Daten für alle Seiten
├── content/
│   ├── faq.json               # FAQ-Daten
│   └── blog/                   # Blog-Artikel (Markdown)
├── components/
│   ├── Header.jsx              # Hauptnavigation
│   ├── Footer.jsx              # Footer mit Logo-Wasserzeichen
│   ├── Logo.jsx                # Logo-Komponente
│   ├── CTA.jsx                 # Call-to-Action Sektionen
│   ├── ProjectCard.jsx         # Projektkarten
│   ├── TestimonialSection.jsx  # Kundenbewertungen
│   ├── WebinarSignupForm.jsx   # Webinar-Anmeldeformular
│   ├── FAQ.jsx                 # FAQ-Bereich
│   ├── BlogCard.jsx            # Blog-Karten
│   ├── TrustLogos.jsx          # Partner-Logos
│   └── SEO.jsx                 # SEO Meta-Tags Komponente
├── pages/
│   ├── index.jsx               # Homepage
│   ├── investieren.jsx         # Investitionsseite
│   ├── projekte.jsx            # Projekte-Übersicht
│   ├── webinar.jsx             # Webinar-Anmeldung
│   ├── ueber-uns.jsx           # Über uns
│   ├── blog.jsx                # Blog-Übersicht
│   └── kontakt.jsx             # Kontaktformular
└── styles/
    └── globals.css             # Globale Styles und Typografie
```

## Design-System

### Farben
- **Dunkelblau**: `#0a142f` (Haupt-Hintergrund)
- **Gold**: `#d4af37` (Akzente, CTAs)
- **Beige**: `#f5f1e8` (Text auf dunklem Hintergrund)
- **Weiß**: `#ffffff` (Haupttext)
- **Dunkelblau hell**: `#1a2a4f` (Karten, Borders)

### Typografie
- **Überschriften**: Playfair Display (Serif)
- **Body-Text**: Inter (Sans-Serif)

## Features

### SEO-Optimierung
- Zentralisierte Meta-Daten-Konfiguration
- SEO-Komponente für dynamische Meta-Tags
- Optimierte Keywords für alle Seiten

### Lead-Generierung
- Webinar-Anmeldeformular mit Webhook-Integration
- Kontaktformular mit Webhook-Integration
- Google Tag Manager Event-Tracking vorbereitet

### Responsive Design
- Mobile-first Ansatz
- Tailwind CSS Breakpoints
- Optimiert für alle Geräte

## Setup & Installation

### Voraussetzungen
- Node.js und npm installiert
- React Development Environment

### Installation

1. Dependencies installieren (falls benötigt):
```bash
npm install
```

2. Umgebung konfigurieren:
   - Erstellen Sie eine `.env` Datei im Projekt
   - Optional: `REACT_APP_API_BASE_URL=https://api.ihredomain.de` (fällt sonst auf Backend-Port 3001 zurück)
   - Optional: `REACT_APP_WEBHOOK_URL=https://hooks.zapier.com/...` (Fallback, falls das Backend einmal nicht erreichbar ist)

3. Development Server starten:
```bash
npm start
```

## Webhook-Integration

Die Formulare (Webinar-Anmeldung und Kontakt) sprechen zunächst das lokale Backend an (`/api/webinar-signup`, `/api/contact`). Über die Hilfsfunktion `utils/apiClient.js` wird automatisch die korrekte Basis-URL ermittelt (lokal `http://localhost:3001`, ansonsten `REACT_APP_API_BASE_URL`). Optional kann zusätzlich ein Webhook als Fallback ausgelöst werden.

### Webhook-Format

**Webinar-Anmeldung:**
```json
{
  "type": "webinar_signup",
  "name": "Max Mustermann",
  "email": "max@example.com",
  "interest": "Erstinformation",
  "message": "Optional message",
  "timestamp": "2025-01-21T12:00:00.000Z"
}
```

**Kontaktformular:**
```json
{
  "type": "contact_inquiry",
  "name": "Max Mustermann",
  "email": "max@example.com",
  "phone": "+49 123 456789",
  "message": "Anfrage",
  "timestamp": "2025-01-21T12:00:00.000Z"
}
```

## SEO Keywords

Die Website ist optimiert für folgende Hauptkeywords:
- neubau immobilien nordzypern
- immobilien nordzypern
- immobilien investment
- kapitalanlage nordzypern
- investieren in nordzypern
- neubauprojekte nordzypern
- immobilien webinar
- immobilien blog nordzypern

## Nächste Schritte (Phase 2 & 3)

- Video-Testimonials und Erfolgsgeschichten hinzufügen
- Google Tag Manager für Event-Tracking integrieren
- Hotjar oder Clarity für Heatmaps und Scroll-Tracking
- Weitere Blog-Artikel und FAQ-Einträge erstellen
- Analytics-Integration erweitern

## Lizenz

© 2025 Rafael Constructions. Alle Rechte vorbehalten.

