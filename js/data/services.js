/**
 * Données structurées bilingues des 10 catégories de services (A à J)
 * Source : Brief Équipements & Services — Joysun Printing
 * Visuels associés strictement aux machines correspondantes (./images/machines/)
 */
window.SERVICES_DATA = [
  {
    id: "A",
    mainImage: "./images/machines/a3-ricoh-printer.webp",
    thumbs: ["./images/machines/a4-ricoh-printer.webp"],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`,
    title: {
      fr: "Impression de documents",
      en: "Document printing"
    },
    shortDesc: {
      fr: "Impression A4 et A3 en couleur ou noir et blanc.",
      en: "A4 and A3 printing in colour or black and white."
    },
    chips: {
      fr: ["Formats A4 & A3", "Couleur ou N&B", "Flyers & brochures"],
      en: ["A4 & A3 sizes", "Colour or B&W", "Flyers & handouts"]
    },
    bulletPoints: {
      fr: [
        "Impression de documents A4",
        "Impression de documents et visuels A3",
        "Impression couleur et noir et blanc",
        "Flyers, avis, brochures et documents de bureau"
      ],
      en: [
        "A4 document printing",
        "A3 document and graphic printing",
        "Colour and black-and-white printing",
        "Flyers, notices, brochures and office documents"
      ]
    },
    equipment: {
      fr: "Imprimantes Ricoh A4 et A3 (Équipements 07 et 11)",
      en: "A4 and A3 Ricoh printers (Equipment 07 & 11)"
    },
    prudence: {
      fr: "Selon les papiers et options de finition disponibles.",
      en: "Subject to available paper stock and finishing options."
    }
  },
  {
    id: "B",
    mainImage: "./images/machines/eco-solvent-machine.webp",
    thumbs: ["./images/machines/plotter-machine.webp"],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    title: {
      fr: "Publicité grand format et signalétique",
      en: "Large-format advertising and signage"
    },
    shortDesc: {
      fr: "Bâches, microperforés et visuels adhésifs pour l'affichage publicitaire.",
      en: "Banners, microperforated prints and adhesive graphics for signage."
    },
    chips: {
      fr: ["Bâches & banderoles", "Adhésifs grand format", "Signalétique"],
      en: ["Banners & displays", "Large stickers", "Signage graphics"]
    },
    bulletPoints: {
      fr: [
        "Impression de bâches et banderoles",
        "Autocollants grand format et visuels adhésifs",
        "Visuels promotionnels et publicitaires",
        "Graphismes de signalétique et d'exposition"
      ],
      en: [
        "Banner and bâche printing",
        "Large-format stickers and adhesive graphics",
        "Promotional and advertising graphics",
        "Signage artwork and display graphics"
      ]
    },
    equipment: {
      fr: "Machine éco-solvant (09) et plotter de découpe (04)",
      en: "Eco-solvent machine (09) and cutting plotter (04)"
    },
    prudence: {
      fr: "Dimensions selon la largeur utile de la machine et les supports disponibles.",
      en: "Dimensions subject to machine width and media compatibility."
    }
  },
  {
    id: "C",
    mainImage: "./images/machines/plotter-machine.webp",
    thumbs: ["./images/machines/eco-solvent-machine.webp"],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>`,
    title: {
      fr: "Production d'autocollants et d'étiquettes",
      en: "Sticker and label production"
    },
    shortDesc: {
      fr: "Autocollants et étiquettes adhésives pour produits, emballages et boutiques.",
      en: "Custom adhesive stickers and labels for products and packaging."
    },
    chips: {
      fr: ["Stickers sur mesure", "Étiquettes produits", "Découpe de formes"],
      en: ["Custom stickers", "Product labels", "Shape cutting"]
    },
    bulletPoints: {
      fr: [
        "Autocollants adhésifs personnalisés",
        "Étiquettes pour produits et emballages",
        "Autocollants de marque pour commerces et entreprises",
        "Découpe de formes sur mesure (selon compatibilité du plotter de découpe)"
      ],
      en: [
        "Custom adhesive stickers",
        "Product and packaging labels",
        "Branding stickers for shops and businesses",
        "Custom-cut sticker shapes (where cutting plotter supports it)"
      ]
    },
    equipment: {
      fr: "Machine éco-solvant (09) et plotter de découpe (04)",
      en: "Eco-solvent machine (09) and cutting plotter (04)"
    },
    prudence: {
      fr: "Découpe selon la compatibilité du fichier et du plotter de découpe.",
      en: "Cutting subject to file and cutting plotter compatibility."
    }
  },
  {
    id: "D",
    mainImage: "./images/machines/dtf-machine.webp",
    thumbs: ["./images/machines/hydraulic-heat-press.webp"],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"></path></svg>`,
    title: {
      fr: "Personnalisation textile DTF",
      en: "DTF textile customisation"
    },
    shortDesc: {
      fr: "Transferts DTF et pressage à chaud sur vêtements compatibles.",
      en: "DTF transfers and heat pressing on compatible garments."
    },
    chips: {
      fr: ["T-shirts & polos", "Tenues de travail", "Pressage à chaud"],
      en: ["T-shirts & polos", "Workwear branding", "Heat press"]
    },
    bulletPoints: {
      fr: [
        "Motifs personnalisés et transferts pour T-shirts",
        "Vêtements de travail et tenues promotionnelles",
        "Graphismes personnalisés sur textiles compatibles"
      ],
      en: [
        "Custom T-shirt designs and transfers",
        "Branded workwear and promotional clothing",
        "Personalised garment graphics for suitable textiles"
      ]
    },
    equipment: {
      fr: "Machine DTF (10) — Pressage à chaud assuré par la presse hydraulique automatique (13)",
      en: "DTF machine (10) — Heat pressing handled by automatic hydraulic heat press (13)"
    },
    prudence: {
      fr: "Application selon la compatibilité du textile fourni.",
      en: "Application subject to garment material compatibility."
    }
  },
  {
    id: "E",
    mainImage: "./images/machines/uv-dtf-machine.webp",
    thumbs: [],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
    title: {
      fr: "Marquage personnalisé UV DTF",
      en: "UV DTF custom branding"
    },
    shortDesc: {
      fr: "Transferts UV DTF pour surfaces rigides, lisses et objets.",
      en: "UV DTF transfers for compatible hard, smooth surfaces."
    },
    chips: {
      fr: ["Bouteilles & gourdes", "Emballages rigides", "Objets promotionnels"],
      en: ["Bottles & tumblers", "Rigid packaging", "Promo objects"]
    },
    bulletPoints: {
      fr: [
        "Décalcomanies personnalisées pour bouteilles et gourdes",
        "Marquage d'emballages et d'objets promotionnels",
        "Visuels personnalisés pour surfaces dures et lisses compatibles"
      ],
      en: [
        "Custom decals for bottles and tumblers",
        "Branding for packaging and promotional objects",
        "Personalised graphics for compatible hard, smooth surfaces"
      ]
    },
    equipment: {
      fr: "Machine UV DTF (12)",
      en: "UV DTF machine (12)"
    },
    prudence: {
      fr: "Destiné aux surfaces dures, lisses et propres compatibles.",
      en: "Intended for compatible hard, smooth and clean surfaces."
    }
  },
  {
    id: "F",
    mainImage: "./images/machines/epson-sublimation-printer.webp",
    thumbs: ["./images/machines/hydraulic-heat-press.webp"],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>`,
    title: {
      fr: "Sublimation et cadeaux personnalisés",
      en: "Sublimation and personalised gifts"
    },
    shortDesc: {
      fr: "Impression par sublimation sur polyester et supports traités.",
      en: "Sublimation printing for polyester items and coated blanks."
    },
    chips: {
      fr: ["Textiles polyester", "Mugs & assiettes", "Cadeaux d'entreprise"],
      en: ["Polyester textiles", "Coated mugs", "Custom gifts"]
    },
    bulletPoints: {
      fr: [
        "Motifs par sublimation sur textiles polyester compatibles",
        "Personnalisation de mugs traités, assiettes et objets cadeaux",
        "Articles promotionnels et cadeaux personnalisés"
      ],
      en: [
        "Sublimation designs for compatible polyester textiles",
        "Personalised designs for coated mugs, plates and gift items",
        "Promotional gifts and branded merchandise"
      ]
    },
    equipment: {
      fr: "Imprimante sublimation Epson (08) — Pressage à chaud assuré par la presse hydraulique automatique (13)",
      en: "Epson sublimation printer (08) — Heat pressing handled by automatic hydraulic heat press (13)"
    },
    prudence: {
      fr: "Nécessite des supports spécifiquement traités pour la sublimation.",
      en: "Requires suitable sublimation blanks and polyester-coated items."
    }
  },
  {
    id: "G",
    mainImage: "./images/machines/a4-laminating-machine.webp",
    thumbs: ["./images/machines/large-laminating-machine.webp"],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><path d="M3 9h18M9 21V9"></path></svg>`,
    title: {
      fr: "Plastification et protection de documents",
      en: "Lamination and document protection"
    },
    shortDesc: {
      fr: "Plastification A4 et lamination grand format pour vos imprimés.",
      en: "A4 and large-format lamination to protect printed items."
    },
    chips: {
      fr: ["Plastification A4", "Certificats & menus", "Lamination grand format"],
      en: ["A4 lamination", "Certificates & menus", "Large-format rolls"]
    },
    bulletPoints: {
      fr: [
        "Plastification de documents format A4",
        "Plastification de certificats, menus, avis et feuilles imprimées",
        "Lamination grand format pour affiches, plans et visuels"
      ],
      en: [
        "A4 document lamination",
        "Lamination of certificates, menus, notices and printed sheets",
        "Large-format lamination for posters, plans and display graphics"
      ]
    },
    equipment: {
      fr: "6 plastifieuses A4 (03) et 1 grande lamineuse (05)",
      en: "Six A4 laminators (03) and one large laminating machine (05)"
    },
    prudence: {
      fr: "Selon la largeur maximale, l'épaisseur et les finitions disponibles.",
      en: "Subject to maximum width, thickness and available finishes."
    }
  },
  {
    id: "H",
    mainImage: "./images/machines/square-badge-press.webp",
    thumbs: ["./images/machines/pvc-card-cutter-octagonal.webp"],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>`,
    title: {
      fr: "Badges, cartes PVC et identification",
      en: "Badges, PVC cards and identification"
    },
    shortDesc: {
      fr: "Badges carrés en aluminium et découpe octogonale de cartes PVC.",
      en: "Square aluminium badges and octagonal PVC card cutting."
    },
    chips: {
      fr: ["Badges carrés alu", "Cartes PVC octogonales", "Finition sur mesure"],
      en: ["Square metal badges", "Octagonal PVC cards", "Card finishing"]
    },
    bulletPoints: {
      fr: [
        "Production de badges carrés en aluminium personnalisés",
        "Découpe et finition de cartes PVC en forme octogonale",
        "Finition de cartes d'identification ou promotionnelles"
      ],
      en: [
        "Square aluminium badge production",
        "Octagonal PVC card cutting and finishing",
        "Custom identification or promotional card finishing"
      ]
    },
    equipment: {
      fr: "Presse pour badges carrés (02) et découpeuse de cartes PVC octogonale (01)",
      en: "Square badge press (02) and octagonal PVC card cutter (01)"
    },
    prudence: {
      fr: "Dimensions et disponibilité des supports à confirmer au devis.",
      en: "Dimensions and blank card availability confirmed on quote."
    }
  },
  {
    id: "I",
    mainImage: "./images/machines/stamp-making-machine.webp",
    thumbs: [],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v8M8 6h8M6 10h12v4a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4v-4z"></path><rect x="4" y="18" width="16" height="4" rx="1"></rect></svg>`,
    title: {
      fr: "Tampons encreurs personnalisés",
      en: "Custom rubber stamps"
    },
    shortDesc: {
      fr: "Fabrication de tampons sur mesure pour entreprises et bureaux.",
      en: "Custom rubber stamps for businesses, offices and addresses."
    },
    chips: {
      fr: ["Tampons d'entreprise", "Noms & adresses", "Usage administratif"],
      en: ["Company stamps", "Name & address", "Office stamps"]
    },
    bulletPoints: {
      fr: [
        "Tampons commerciaux et d'entreprise",
        "Tampons nominatifs et d'adresse",
        "Tampons administratifs et de bureau"
      ],
      en: [
        "Business and company stamps",
        "Name and address stamps",
        "Office and administrative stamps"
      ]
    },
    equipment: {
      fr: "Machine de fabrication de tampons (Équipement 06)",
      en: "Stamp-making machine (Equipment 06)"
    },
    prudence: {
      fr: "Formats de boîtiers et couleurs d'encre selon disponibilité.",
      en: "Stamp case formats and ink colours subject to stock availability."
    }
  },
  {
    id: "J",
    mainImage: "./images/machines/embroidery-machine.webp",
    thumbs: [],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>`,
    title: {
      fr: "Broderie personnalisée et marquage textile",
      en: "Custom Embroidery and Textile Branding"
    },
    shortDesc: {
      fr: "Broderie de logos, noms et lettrages sur polos, uniformes et casquettes.",
      en: "Logo, name and lettering embroidery on polos, uniforms and caps."
    },
    chips: {
      fr: ["Polos & uniformes", "Casquettes & sacs", "Logos & lettrages"],
      en: ["Polos & uniforms", "Caps & bags", "Logos & lettering"]
    },
    bulletPoints: {
      fr: [
        "Broderie de logos sur polos et T-shirts",
        "Uniformes d'entreprise et vêtements de travail",
        "Uniformes scolaires et marquage institutionnel",
        "Noms, initiales et lettrages personnalisés",
        "Broderie sur casquettes, chapeaux et sacs",
        "Tenues de sport et vêtements promotionnels"
      ],
      en: [
        "Custom logo embroidery on polo shirts and T-shirts",
        "Corporate uniforms and workwear embroidery",
        "School uniforms and institutional branding",
        "Personalised names, initials and lettering",
        "Embroidery on caps, hats and bags",
        "Sportswear, teamwear and promotional clothing"
      ]
    },
    equipment: {
      fr: "Machine à broder (Équipement 14)",
      en: "Embroidery machine (Equipment 14)"
    },
    prudence: {
      fr: "Selon la surface de broderie, le fichier et l'épaisseur du textile.",
      en: "Subject to embroidery area, digitised file and fabric thickness."
    }
  }
];
