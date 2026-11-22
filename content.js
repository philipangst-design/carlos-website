/* =========================================================
   INHALTE ZUM BEARBEITEN
   Hier können WhatsApp-Nummer, Amazon-Links und Partner
   ohne Programmierkenntnisse angepasst werden.
   ========================================================= */

// WhatsApp-Nummer im internationalen Format, nur Ziffern (z. B. 58412XXXXXXX)
// LEER = Platzhalter. Bitte Carlos' Nummer eintragen.
window.WHATSAPP_NUMBER = "";

// Amazon-Produkte. Texte je Sprache: de / en / es. "url" = Amazon-Partnerlink, "cat" = supplements | training
window.TOOLS = [
  { cat: "supplements", name: { de: "Whey-Protein", en: "Whey protein", es: "Proteína whey" }, note: { de: "Nach dem Training & nach Sprungtagen", en: "After training & jump days", es: "Después del entrenamiento y días de salto" }, url: "" },
  { cat: "supplements", name: { de: "Kreatin Monohydrat", en: "Creatine monohydrate", es: "Creatina monohidratada" }, note: { de: "Kraft und Regeneration", en: "Strength and recovery", es: "Fuerza y recuperación" }, url: "" },
  { cat: "supplements", name: { de: "Elektrolyte", en: "Electrolytes", es: "Electrolitos" }, note: { de: "Für lange Tage in Sonne und Höhe", en: "For long days in sun and altitude", es: "Para días largos de sol y altura" }, url: "" },
  { cat: "supplements", name: "Omega-3", note: { de: "Gelenke und Fokus", en: "Joints and focus", es: "Articulaciones y concentración" }, url: "" },
  { cat: "training", name: { de: "Kettlebell-Set", en: "Kettlebell set", es: "Set de kettlebells" }, note: { de: "Ganzkörperkraft, überall einsetzbar", en: "Full-body strength, anywhere", es: "Fuerza de cuerpo completo, en cualquier lugar" }, url: "" },
  { cat: "training", name: { de: "Widerstandsbänder", en: "Resistance bands", es: "Bandas de resistencia" }, note: { de: "Mobilität & Schulterstabilität", en: "Mobility & shoulder stability", es: "Movilidad y estabilidad de hombros" }, url: "" },
  { cat: "training", name: { de: "Klimmzugstange", en: "Pull-up bar", es: "Barra de dominadas" }, note: { de: "Griffkraft fürs Klettern", en: "Grip strength for climbing", es: "Fuerza de agarre para escalar" }, url: "" },
  { cat: "training", name: "Balance Board", note: { de: "Gleichgewicht für Surf & Kite", en: "Balance for surf & kite", es: "Equilibrio para surf y kite" }, url: "" }
];

// Partner. "logo" = Pfad zur Logodatei (z. B. "assets/partner-furia.png"), "url" = Website
window.PARTNERS = [
  { name: "Furia Team", logo: "", url: "https://www.instagram.com/furiateamvzla/" },
  { name: "Partner 2", logo: "", url: "" },
  { name: "Partner 3", logo: "", url: "" },
  { name: "Partner 4", logo: "", url: "" }
];
