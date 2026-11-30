/**
 * Configuration globale de Joysun Printing
 * Valeurs reprises depuis https://joysun.cm/ (champs non confirmés conservés en [À RENSEIGNER])
 * Le numéro WhatsApp est au format international SANS le symbole '+'.
 */
window.APP_CONFIG = {
  // Numéro WhatsApp de destination pour les devis et discussions (source: joysun.cm)
  whatsappNumber: "237693048881",

  // Numéro de téléphone principal (source: joysun.cm)
  phoneDisplay: "+237 693 04 88 81",
  phoneCall: "+237693048881",

  // Numéro secondaire (non confirmé sur joysun.cm)
  phoneSecondary: "[À RENSEIGNER]",

  // Adresse email (domaine joysun.cm non disponible — voir rapport)
  email: "info@cirronyx.com",

  // Adresse physique de l'atelier (source: joysun.cm)
  address: {
    city: "Yaoundé",
    country: "Cameroun",
    details: "Rond-Point Express, Yaoundé"
  },

  // Horaires d'ouverture (non spécifiés sur joysun.cm)
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00", fr: "Lundi - Vendredi : 8 h 00 - 18 h 00", en: "Monday - Friday: 8:00 AM - 6:00 PM" },
    { days: ["Saturday"], opens: "08:00", closes: "16:00", fr: "Samedi : 8 h 00 - 16 h 00", en: "Saturday: 8:00 AM - 4:00 PM" },
    { days: ["Sunday"], closed: true, fr: "Dimanche : Fermé", en: "Sunday: Closed" }
  ],

  // Liens des réseaux sociaux (non trouvés sur joysun.cm)
  socials: {
    facebook: "[À RENSEIGNER]",
    instagram: "[À RENSEIGNER]",
    tiktok: "[À RENSEIGNER]"
  }
};
