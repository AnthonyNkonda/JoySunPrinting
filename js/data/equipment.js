/**
 * Données structurées bilingues des 14 équipements
 * Source : Brief Équipements & Services (Lignes 01 à 14)
 * Corrections : "plotter de découpe" / "Découpe grand format" (04), "pressage à chaud" (13), zéro superlatif.
 */
window.EQUIPMENT_DATA = [
  {
    id: "01",
    name: {
      fr: "Découpeuse de cartes PVC (forme octogonale)",
      en: "PVC card cutter (octagonal shape)"
    },
    quantity: 1,
    image: "./images/machines/pvc-card-cutter-octagonal.webp",
    family: {
      fr: "Badges, cartes & finition",
      en: "Badges, cards & finishing"
    },
    mainCapability: {
      fr: "Finition de cartes PVC",
      en: "PVC card finishing"
    },
    service: {
      fr: "Découpe de cartes PVC en forme octogonale.",
      en: "Cut PVC cards into an octagonal shape."
    },
    notes: {
      fr: "Selon dimensions des cartes et outillage disponible.",
      en: "Subject to card dimensions and tooling specifications."
    }
  },
  {
    id: "02",
    name: {
      fr: "Presse pour badges carrés",
      en: "Square badge press machine"
    },
    quantity: 1,
    image: "./images/machines/square-badge-press.webp",
    family: {
      fr: "Badges, cartes & finition",
      en: "Badges, cards & finishing"
    },
    mainCapability: {
      fr: "Production de badges",
      en: "Badge production"
    },
    service: {
      fr: "Production de badges carrés personnalisés en aluminium.",
      en: "Produce aluminium personalised square badges."
    },
    notes: {
      fr: "Selon disponibilité des supports en aluminium.",
      en: "Subject to aluminium blank stock availability."
    }
  },
  {
    id: "03",
    name: {
      fr: "Plastifieuses A4",
      en: "A4 laminating machines"
    },
    quantity: 6,
    image: "./images/machines/a4-laminating-machine.webp",
    family: {
      fr: "Finition & plastification",
      en: "Finishing & lamination"
    },
    mainCapability: {
      fr: "Plastification de documents",
      en: "Document lamination"
    },
    service: {
      fr: "Plastification de documents A4, certificats, encarts d'identification et feuilles imprimées.",
      en: "Laminate A4 documents, certificates, ID inserts and printed sheets."
    },
    notes: {
      fr: "6 unités répertoriées à l'atelier.",
      en: "6 units listed in the workshop."
    }
  },
  {
    id: "04",
    name: {
      fr: "Plotter de découpe",
      en: "Plotter machine"
    },
    quantity: 1,
    image: "./images/machines/plotter-machine.webp",
    family: {
      fr: "Grand format & découpe",
      en: "Large format & cutting"
    },
    mainCapability: {
      fr: "Découpe grand format",
      en: "Plotting / large-format cutting"
    },
    service: {
      fr: "Découpe grand format d'éléments imprimés tels que les autocollants et adhésifs.",
      en: "Large format cutting out of printed items such as stickers."
    },
    notes: {
      fr: "Précision : il s'agit d'un plotter de découpe, et non d'une imprimante.",
      en: "Clarification: this equipment is a cutting plotter, not a printing press."
    }
  },
  {
    id: "05",
    name: {
      fr: "Grande lamineuse",
      en: "Large laminating machine"
    },
    quantity: 1,
    image: "./images/machines/large-laminating-machine.webp",
    family: {
      fr: "Finition & plastification",
      en: "Finishing & lamination"
    },
    mainCapability: {
      fr: "Lamination grand format",
      en: "Large-format lamination"
    },
    service: {
      fr: "Lamination de grands imprimés tels que posters, plans, signalétique et panneaux visuels, selon la largeur de la machine.",
      en: "Laminate large printed items such as posters, plans, signage and display graphics, subject to machine width."
    },
    notes: {
      fr: "Selon largeur maximale, épaisseur et finitions disponibles.",
      en: "Subject to maximum machine width, thickness and available finishes."
    }
  },
  {
    id: "06",
    name: {
      fr: "Machine de fabrication de tampons",
      en: "Stamp-making machine"
    },
    quantity: 1,
    image: "./images/machines/stamp-making-machine.webp",
    family: {
      fr: "Tampons & marquage",
      en: "Stamps & marking"
    },
    mainCapability: {
      fr: "Production de tampons en caoutchouc",
      en: "Rubber stamp production"
    },
    service: {
      fr: "Fabrication de tampons personnalisés pour entreprises, bureaux et adresses.",
      en: "Make custom business, office and address stamps."
    },
    notes: {
      fr: "Selon les formats de montures et encres disponibles.",
      en: "Subject to stamp case formats and ink availability."
    }
  },
  {
    id: "07",
    name: {
      fr: "Imprimante Ricoh A3",
      en: "A3 Ricoh printer"
    },
    quantity: 1,
    image: "./images/machines/a3-ricoh-printer.webp",
    family: {
      fr: "Impression numérique documentaire",
      en: "Digital document printing"
    },
    mainCapability: {
      fr: "Impression numérique de documents",
      en: "Digital document printing"
    },
    service: {
      fr: "Impression de documents et graphiques jusqu'au format A3, selon supports compatibles.",
      en: "Print documents and graphics up to A3 size, subject to supported media and specifications."
    },
    notes: {
      fr: "Selon grammages et papiers disponibles.",
      en: "Subject to available paper stock and specifications."
    }
  },
  {
    id: "08",
    name: {
      fr: "Imprimante sublimation Epson",
      en: "Epson sublimation printer"
    },
    quantity: 1,
    image: "./images/machines/epson-sublimation-printer.webp",
    family: {
      fr: "Impression & personnalisation textile",
      en: "Textile printing & customisation"
    },
    mainCapability: {
      fr: "Impression par transfert de sublimation",
      en: "Sublimation transfer printing"
    },
    service: {
      fr: "Impression de motifs par sublimation pour articles traités ou en polyester compatibles.",
      en: "Print sublimation designs for compatible coated or polyester items."
    },
    notes: {
      fr: "Le pressage à chaud est assuré par la presse hydraulique automatique (13).",
      en: "Heat pressing is handled by the automatic hydraulic heat press (13)."
    }
  },
  {
    id: "09",
    name: {
      fr: "Machine éco-solvant (bâches et autocollants)",
      en: "Eco-solvent machine (banner and sticker printing)"
    },
    quantity: 1,
    image: "./images/machines/eco-solvent-machine.webp",
    family: {
      fr: "Grand format & découpe",
      en: "Large format & cutting"
    },
    mainCapability: {
      fr: "Impression grand format de bâches et stickers",
      en: "Large-format banner and sticker printing"
    },
    service: {
      fr: "Impression de bâches, supports microperforés grand format et autocollants adhésifs pour la publicité et la signalétique.",
      en: "Print banners, microperforated large scale printing and adhesive stickers for advertising, branding and signage."
    },
    notes: {
      fr: "Selon largeur de la machine et supports disponibles.",
      en: "Subject to machine width and media availability."
    }
  },
  {
    id: "10",
    name: {
      fr: "Machine DTF",
      en: "DTF machine"
    },
    quantity: 1,
    image: "./images/machines/dtf-machine.webp",
    family: {
      fr: "Impression & personnalisation textile",
      en: "Textile printing & customisation"
    },
    mainCapability: {
      fr: "Transferts textiles Direct-to-Film",
      en: "Direct-to-Film garment transfers"
    },
    service: {
      fr: "Production de transferts DTF pour application sur vêtements et matières textiles compatibles.",
      en: "Produce DTF transfers for application to suitable garments such as textile materials."
    },
    notes: {
      fr: "Le pressage à chaud est assuré par la presse hydraulique automatique (13).",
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
    image: "./images/machines/a4-ricoh-printer.webp",
    family: {
      fr: "Impression numérique documentaire",
      en: "Digital document printing"
    },
    mainCapability: {
      fr: "Impression numérique de documents",
      en: "Digital document printing"
    },
    service: {
      fr: "Impression de documents courants, flyers et autres supports A4, selon papiers et finitions disponibles.",
      en: "Print everyday documents, flyers and other A4 materials, subject to paper and finishing options."
    },
    notes: {
      fr: "Selon stock de papier et options de finition.",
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
    image: "./images/machines/uv-dtf-machine.webp",
    family: {
      fr: "Objets & marquage spécial",
      en: "Promotional objects & branding"
    },
    mainCapability: {
      fr: "Transferts UV DTF",
      en: "UV DTF transfers"
    },
    service: {
      fr: "Production de transferts UV DTF pour décorer des surfaces dures et lisses compatibles (bouteilles, gobelets, emballages, objets promotionnels).",
      en: "Produce UV DTF transfers for decorating suitable hard, smooth surfaces such as bottles, tumblers, packaging and promotional items."
    },
    notes: {
      fr: "Pour supports rigides, lisses et non poreux compatibles.",
      en: "Intended for compatible hard, smooth, non-porous surfaces."
    }
  },
  {
    id: "13",
    name: {
      fr: "Presse à chaud hydraulique automatique",
      en: "Automatic hydraulic heat press"
    },
    quantity: 1,
    image: "./images/machines/hydraulic-heat-press.webp",
    family: {
      fr: "Impression & personnalisation textile",
      en: "Textile printing & customisation"
    },
    mainCapability: {
      fr: "Pressage à chaud sur textile",
      en: "Textile pressing with heat"
    },
    service: {
      fr: "Prend en charge d'importants volumes d'impression et de pressage à chaud sur matières textiles.",
      en: "Handles large quantities orders for textile material printing and pressing."
    },
    notes: {
      fr: "Assure le pressage à chaud pour les travaux DTF et sublimation (catégories D et F).",
      en: "Provides heat pressing for DTF and sublimation jobs (categories D & F)."
    }
  },
  {
    id: "14",
    name: {
      fr: "Machine à broder",
      en: "Embroidery machine"
    },
    quantity: 1,
    image: "./images/machines/embroidery-machine.webp",
    family: {
      fr: "Impression & personnalisation textile",
      en: "Textile printing & customisation"
    },
    mainCapability: {
      fr: "Broderie sur textile",
      en: "Textile embroidery"
    },
    service: {
      fr: "Broderie sur textile, qu'elle soit décorative ou formelle.",
      en: "Handles embroidering on textile, whether decorative or formal."
    },
    notes: {
      fr: "Selon la surface de broderie et l'épaisseur du textile.",
      en: "Subject to embroidery area, digitised design and fabric thickness."
    }
  }
];
