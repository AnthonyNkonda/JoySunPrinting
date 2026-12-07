/**
 * Configuration globale de Joysun Printing
 * Valeurs reprises depuis https://joysun.cm/ (champs non confirmés conservés en [À RENSEIGNER])
 * Le numéro WhatsApp est au format international SANS le symbole '+'.
 */
window.APP_CONFIG = {
  brandName: "Joysun Printing",
  dotGrid: { enabled: true },
  // Numéro WhatsApp de destination pour les devis et discussions (source: joysun.cm)
  whatsappNumber: "237693048881",

  // Numéro de téléphone principal (source: joysun.cm)
  phoneDisplay: "+237 693 04 88 81",
  phoneCall: "+237693048881",

  // Numéro secondaire (non confirmé sur joysun.cm)
  phoneSecondary: "",

  // Adresse email (domaine joysun.cm non disponible — voir rapport)
  email: "info@cirronyx.com",

  // Adresse physique de l'atelier (source: joysun.cm)
  address: {
    city: "Yaoundé",
    country: "Cameroun",
    details: "Rond-Point Express, Yaoundé"
  },

  // Horaires confirmés par le client
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "18:00", fr: "Lundi - Samedi : 8 h 00 - 18 h 00", en: "Monday - Saturday: 8:00 AM - 6:00 PM" },
    { days: ["Sunday"], closed: true, fr: "Dimanche : Fermé", en: "Sunday: Closed" }
  ],

  // Liens des réseaux sociaux (non trouvés sur joysun.cm)
  socials: {
    facebook: { label: "JoySun Printing", url: "" },
    instagram: { label: "JoySun Printing", url: "" },
    tiktok: { label: "JoySun Printing", url: "" }
  }
};
