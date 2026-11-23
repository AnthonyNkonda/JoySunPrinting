/**
 * Données structurées bilingues des 14 équipements
 * Source de vérité : Tableau 1 'Equipment inventory' du PDF
 * Dénominations génériques strictes (aucun nom de modèle commercial non confirmé)
 * Quantités exactes (dont 6 plastifieuses A4 en n°03)
 */
window.EQUIPMENT_DATA = [
  {
    id: "01",
    name: {
      fr: "Découpeuse de cartes PVC (forme octogonale)",
      en: "PVC card cutter (octagonal shape)"
    },
    quantity: 1,
    image: "./images/machines/pvc-card-cutter-octagonal.png",
    family: {
      fr: "Badges, cartes & finition",
      en: "Badges, cards & finishing"
    },
    mainCapability: {
      fr: "Finition et découpe de cartes PVC",
      en: "PVC card finishing"
    },
    service: {
      fr: "Découpe de cartes PVC au format octogonal pour badges et cartes de membre.",
      en: "Cut PVC cards into an octagonal shape."
    },
    notes: {
      fr: "Selon compatibilité des cartes et gabarits d'outillage.",
      en: "Subject to blank card dimensions and tooling specifications."
    }
  },
  {
    id: "02",
    name: {
      fr: "Presse manuelle pour badges carrés",
      en: "Square badge press machine"
    },
    quantity: 1,
    image: "./images/machines/square-badge-press.png",
    family: {
      fr: "Badges, cartes & finition",
      en: "Badges, cards & finishing"
    },
    mainCapability: {
      fr: "Fabrication de badges métalliques",
      en: "Badge production"
    },
    service: {
      fr: "Production de badges carrés personnalisés en aluminium.",
      en: "Produce aluminium personalised square badges."
    },
    notes: {
      fr: "Selon disponibilité des coques et attaches en aluminium.",
      en: "Subject to aluminium blank stock availability."
    }
  },
  {
    id: "03",
    name: {
      fr: "Plastifieuses thermiques A4",
      en: "A4 laminating machines"
    },
    quantity: 6,
    image: "./images/machines/a4-laminating-machine.png",
    family: {
      fr: "Finition & plastification",
      en: "Finishing & lamination"
    },
    mainCapability: {
      fr: "Plastification de documents et feuilles A4",
      en: "Document lamination"
    },
    service: {
      fr: "Plastification de documents A4, diplômes, certificats, encarts d'identification et feuilles imprimées.",
      en: "Laminate A4 documents, certificates, ID inserts and printed sheets."
    },
    notes: {
      fr: "Parc de 6 unités permettant le traitement simultané de plusieurs séries de documents.",
      en: "Fleet of 6 units enabling simultaneous processing of document batches."
    }
  },
  {
    id: "04",
    name: {
      fr: "Plotter de découpe",
      en: "Plotter machine"
    },
    quantity: 1,
    image: "./images/machines/plotter-machine.png",
    family: {
      fr: "Grand format & découpe",
      en: "Large format & cutting"
    },
    mainCapability: {
      fr: "Découpe assistée par ordinateur / découpe grand format",
      en: "Plotting / large-format output"
    },
    service: {
      fr: "Découpe grand format et découpe de contours pour éléments imprimés tels que stickers et lettrages adhésifs.",
      en: "Large format cutting out of printed items such as stickers and vinyl lettering."
    },
    notes: {
      fr: "Précision technique : il s'agit d'un traceur/plotter de découpe de précision, et non d'une imprimante.",
      en: "Technical clarification: this unit is a dedicated cutting plotter, not a printing press."
    }
  },
  {
    id: "05",
    name: {
      fr: "Grande lamineuse",
      en: "Large laminating machine"
    },
    quantity: 1,
    image: "./images/machines/large-laminating-machine.png",
    family: {
      fr: "Finition & plastification",
      en: "Finishing & lamination"
    },
    mainCapability: {
      fr: "Lamination et plastification grand format",
      en: "Large-format lamination"
    },
    service: {
      fr: "Lamination de visuels imprimés grand format tels que posters, plans d'architecte, signalétique et panneaux visuels.",
      en: "Laminate large printed items such as posters, plans, signage and display graphics."
    },
    notes: {
      fr: "Sous réserve de la laize maximale de la machine et des films de protection disponibles.",
      en: "Subject to maximum machine width and available protective laminates."
    }
  },
  {
    id: "06",
    name: {
      fr: "Machine de fabrication de tampons",
      en: "Stamp-making machine"
    },
    quantity: 1,
    image: "./images/machines/stamp-making-machine.svg",
    family: {
      fr: "Tampons & gravure",
      en: "Stamps & marking"
    },
    mainCapability: {
      fr: "Production de tampons encreurs en caoutchouc",
      en: "Rubber stamp production"
    },
    service: {
      fr: "Fabrication de tampons encreurs sur mesure pour entreprises, administrations, commerces et adresses.",
      en: "Make custom business, office and address stamps."
    },
    notes: {
      fr: "Selon dimensions de boîtiers et montures disponibles.",
      en: "Subject to casing dimensions and ink type availability."
    }
  },
  {
    id: "07",
    name: {
      fr: "Imprimante Ricoh A3",
      en: "A3 Ricoh printer"
    },
    quantity: 1,
    image: "./images/machines/a3-ricoh-printer.png",
    family: {
      fr: "Impression numérique documentaire",
      en: "Digital document printing"
    },
    mainCapability: {
      fr: "Impression numérique de documents et graphiques",
      en: "Digital document printing"
    },
    service: {
      fr: "Impression de documents et de visuels graphiques jusqu'au format A3.",
      en: "Print documents and graphics up to A3 size."
    },
    notes: {
      fr: "Sous réserve des papiers, grammages et spécifications compatibles.",
      en: "Subject to supported paper stock, weights and specifications."
    }
  },
  {
    id: "08",
    name: {
      fr: "Imprimante sublimation Epson",
      en: "Epson sublimation printer"
    },
    quantity: 1,
    image: "./images/machines/epson-sublimation-printer.png",
    family: {
      fr: "Impression & personnalisation textile",
      en: "Textile printing & customisation"
    },
    mainCapability: {
      fr: "Impression par transfert de sublimation",
      en: "Sublimation transfer printing"
    },
    service: {
      fr: "Impression de motifs par sublimation pour textiles en polyester compatibles ou objets traités pour sublimation.",
      en: "Print sublimation designs for compatible coated or polyester items."
    },
    notes: {
      fr: "Le pressage thermique est assuré par la presse hydraulique automatique (13).",
      en: "Heat pressing is handled by the automatic hydraulic heat press (13)."
    }
  },
  {
    id: "09",
    name: {
      fr: "Machine éco-solvant (bannières et adhésifs)",
      en: "Eco-solvent machine (banner and sticker printing)"
    },
    quantity: 1,
    image: "./images/machines/eco-solvent-machine.png",
    family: {
      fr: "Grand format & découpe",
      en: "Large format & cutting"
    },
    mainCapability: {
      fr: "Impression grand format de bâches et stickers",
      en: "Large-format banner and sticker printing"
    },
    service: {
      fr: "Impression de bâches, toiles microperforées et adhésifs vinyles pour publicité, enseignes et signalétique.",
      en: "Print banners, microperforated large scale printing and adhesive stickers for advertising, branding and signage."
    },
    notes: {
      fr: "Encres éco-solvant résistantes aux UV et aux intempéries.",
      en: "Eco-solvent inks suitable for indoor and outdoor display."
    }
  },
  {
    id: "10",
    name: {
      fr: "Machine DTF (Direct-to-Film)",
      en: "DTF machine"
    },
    quantity: 1,
    image: "./images/machines/dtf-machine.png",
    family: {
      fr: "Impression & personnalisation textile",
      en: "Textile printing & customisation"
    },
    mainCapability: {
      fr: "Transferts textiles Direct-to-Film",
      en: "Direct-to-Film garment transfers"
    },
    service: {
      fr: "Production de transferts DTF pour application sur vêtements et textiles compatibles tels que coton ou mélanges.",
      en: "Produce DTF transfers for application to suitable garments such as textile materials."
    },
    notes: {
      fr: "Le pressage thermique est assuré par la presse hydraulique automatique (13).",
      en: "Heat pressing is handled by the automatic hydraulic heat press (13)."
    }
  },
  {
    id: "11",
    name: {
      fr: "Imprimante Ricoh A4",
      en: "A4 Ricoh printer"
    },
    quantity: 1,
    image: "./images/machines/a4-ricoh-printer.svg",
    family: {
      fr: "Impression numérique documentaire",
      en: "Digital document printing"
    },
    mainCapability: {
      fr: "Impression numérique de documents bureautiques",
      en: "Digital document printing"
    },
    service: {
      fr: "Impression de documents courants, prospectus, rapports et supports A4.",
      en: "Print everyday documents, flyers and other A4 materials."
    },
    notes: {
      fr: "Sous réserve des choix de papiers et finitions disponibles.",
      en: "Subject to available paper stock and finishing options."
    }
  },
  {
    id: "12",
    name: {
      fr: "Machine UV DTF",
      en: "UV DTF machine"
    },
    quantity: 1,
    image: "./images/machines/uv-dtf-machine.png",
    family: {
      fr: "Objets & marquage spécial",
      en: "Promotional objects & branding"
    },
    mainCapability: {
      fr: "Transferts UV DTF en relief pour objets",
      en: "UV DTF transfers"
    },
    service: {
      fr: "Production de transferts UV DTF pour décorer des surfaces rigides et lisses (bouteilles, gourdes, emballages, objets promotionnels).",
      en: "Produce UV DTF transfers for decorating suitable hard, smooth surfaces such as bottles, tumblers, packaging and promotional items."
    },
    notes: {
      fr: "Adhérence sur supports non poreux dégraissés sans nécessiter de passage en presse thermique.",
      en: "Adheres to smooth non-porous surfaces without requiring a heat press cycle."
    }
  },
  {
    id: "13",
    name: {
      fr: "Presse thermique hydraulique automatique",
      en: "Automatic hydraulic heat press"
    },
    quantity: 1,
    image: "./images/machines/hydraulic-heat-press.png",
    family: {
      fr: "Impression & personnalisation textile",
      en: "Textile printing & customisation"
    },
    mainCapability: {
      fr: "Pressage thermique textile sous haute pression",
      en: "Textile pressing with heat"
    },
    service: {
      fr: "Traitement des commandes de marquage et pressage thermique sur matières textiles en séries moyennes et grandes.",
      en: "Handles orders for textile material printing and pressing."
    },
    notes: {
      fr: "Précision technique : cette presse industrielle assure le pressage thermique de tous les travaux DTF et sublimation (catégories D et F).",
      en: "Technical clarification: this automated press provides heat transfer for all DTF and sublimation jobs (categories D & F)."
    }
  },
  {
    id: "14",
    name: {
      fr: "Machine à broder",
      en: "Embroidery machine"
    },
    quantity: 1,
    image: "./images/machines/embroidery-machine.png",
    family: {
      fr: "Impression & personnalisation textile",
      en: "Textile printing & customisation"
    },
    mainCapability: {
      fr: "Broderie sur textile",
      en: "Textile embroidery"
    },
    service: {
      fr: "Réalisation de broderies sur textile, qu'elles soient décoratives ou professionnelles (logos, noms, tenues d'entreprise).",
      en: "Handles embroidering on textile being it decorative or formal."
    },
    notes: {
      fr: "Sous réserve de faisabilité du fichier et de l'épaisseur du support textile.",
      en: "Subject to embroidery digitization feasibility and fabric thickness."
    }
  }
];

