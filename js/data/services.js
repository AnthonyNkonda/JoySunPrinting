/**
 * Données structurées bilingues des 10 catégories de services (A à J)
 * Source de vérité : Document PDF 'Website Equipment & Services Brief'
 * Corrections intégrées :
 * - Retrait strict de toute mention de scan/numérisation en Catégorie A
 * - Précision sur la presse hydraulique automatique (13) pour les catégories D et F
 * - Précision sur le plotter de découpe (04) pour les catégories B et C
 * - Formulations prudentes ("selon disponibilité", "selon compatibilité")
 */
window.SERVICES_DATA = [
  {
    id: "A",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`,
    title: {
      fr: "Impression de documents et travaux type photocopie",
      en: "Document printing and photocopy-style jobs"
    },
    shortDesc: {
      fr: "Impression bureautique et professionnelle de vos documents administratifs, commerciaux et graphiques.",
      en: "Office and professional printing for administrative, business, and graphic documents."
    },
    bulletPoints: {
      fr: [
        "Impression de documents format A4",
        "Impression de documents et graphiques format A3",
        "Impression en couleur et en noir et blanc",
        "Flyers, notices, dépliants et documents de bureau"
      ],
      en: [
        "A4 document printing",
        "A3 document and graphic printing",
        "Colour and black-and-white printing",
        "Flyers, notices, handouts, and office documents"
      ]
    },
    equipment: {
      fr: "Imprimantes Ricoh A4 et A3 (Équipements 07 et 11)",
      en: "A4 and A3 Ricoh printers (Equipment 07 & 11)"
    },
    prudence: {
      fr: "Sous réserve des papiers et options de finition disponibles.",
      en: "Subject to available paper stock and finishing options."
    }
  },
  {
    id: "B",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    title: {
      fr: "Publicité grand format et signalétique",
      en: "Large-format advertising and signage"
    },
    shortDesc: {
      fr: "Solutions d'affichage et de communication visuelle grand format pour vos événements et votre visibilité.",
      en: "Large-format display and visual communication solutions for events and branding."
    },
    bulletPoints: {
      fr: [
        "Impression de bâches et banderoles publicitaires",
        "Stickers grand format et visuels adhésifs",
        "Supports promotionnels et affiches d'exposition",
        "Visuels pour signalétique et panneaux d'information"
      ],
      en: [
        "Banner and bâche printing",
        "Large-format stickers and adhesive graphics",
        "Promotional and advertising graphics",
        "Signage artwork and display graphics"
      ]
    },
    equipment: {
      fr: "Machine éco-solvant (09) et Plotter de découpe (04)",
      en: "Eco-solvent machine (09) and Plotter machine (04)"
    },
    prudence: {
      fr: "Formats et laizes selon compatibilité de la machine.",
      en: "Dimensions subject to machine width and media compatibility."
    }
  },
  {
    id: "C",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>`,
    title: {
      fr: "Production de stickers et étiquettes",
      en: "Sticker and label production"
    },
    shortDesc: {
      fr: "Fabrication d'autocollants personnalisés pour le packaging, l'étiquetage de produits et le marquage.",
      en: "Custom adhesive stickers for packaging, product labelling, and brand identification."
    },
    bulletPoints: {
      fr: [
        "Stickers adhésifs sur mesure",
        "Étiquettes pour produits et emballages",
        "Stickers de marque pour commerces et entreprises",
        "Découpe de formes sur mesure (selon compatibilité du plotter de découpe)"
      ],
      en: [
        "Custom adhesive stickers",
        "Product and packaging labels",
        "Branding stickers for shops and businesses",
        "Custom-cut sticker shapes (where cutting equipment supports it)"
      ]
    },
    equipment: {
      fr: "Machine éco-solvant (09) et Plotter de découpe (04)",
      en: "Eco-solvent machine (09) and Plotter machine (04)"
    },
    prudence: {
      fr: "Découpe de contours selon compatibilité du fichier et de la lame.",
      en: "Contour cutting subject to vector file and blade compatibility."
    }
  },
  {
    id: "D",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"></path></svg>`,
    title: {
      fr: "Personnalisation de vêtements et textiles",
      en: "Garment and textile customisation"
    },
    shortDesc: {
      fr: "Impression numérique DTF pour marquage de vêtements avec transfert thermique haute tenue.",
      en: "Direct-to-Film (DTF) garment printing with heat pressing for durable textile branding."
    },
    bulletPoints: {
      fr: [
        "Motifs personnalisés et transferts sur T-shirts",
        "Vêtements de travail et tenues professionnelles",
        "Graphismes personnalisés sur textiles compatibles"
      ],
      en: [
        "Custom T-shirt designs and transfers",
        "Branded workwear and promotional clothing",
        "Personalised garment graphics for suitable textiles"
      ]
    },
    equipment: {
      fr: "Machine DTF (10) — Pressage thermique assuré par la presse hydraulique automatique (13)",
      en: "DTF machine (10) — Heat pressing handled by automatic hydraulic heat press (13)"
    },
    prudence: {
      fr: "Application soumise à la compatibilité de la matière textile.",
      en: "Application subject to garment material and fabric compatibility."
    }
  },
  {
    id: "E",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
    title: {
      fr: "Marquage personnalisé par transfert UV DTF",
      en: "UV DTF custom branding"
    },
    shortDesc: {
      fr: "Transferts adhésifs UV en relief pour la personnalisation d'objets rigides et de contenants.",
      en: "Relief UV adhesive transfers for personalising rigid objects and containers."
    },
    bulletPoints: {
      fr: [
        "Stickers transfert pour bouteilles, gourdes et contenants",
        "Marquage pour emballages et objets promotionnels",
        "Graphismes personnalisés pour surfaces dures et lisses compatibles"
      ],
      en: [
        "Custom decals for bottles, tumblers, and flasks",
        "Branding for packaging and promotional objects",
        "Personalised graphics for compatible hard, smooth surfaces"
      ]
    },
    equipment: {
      fr: "Machine UV DTF (12)",
      en: "UV DTF machine (12)"
    },
    prudence: {
      fr: "Adhérence optimale sur surfaces lisses, propres et dégraissées.",
      en: "Optimal adhesion on smooth, clean, degreased surfaces."
    }
  },
  {
    id: "F",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>`,
    title: {
      fr: "Impression par sublimation et cadeaux personnalisés",
      en: "Sublimation printing and personalised gifts"
    },
    shortDesc: {
      fr: "Impression par sublimation thermique pour textiles polyester et objets traités spécialement.",
      en: "Sublimation printing for polyester textiles and specially coated gift items."
    },
    bulletPoints: {
      fr: [
        "Motifs sur textiles en polyester compatibles et supports sublimables",
        "Personnalisation de mugs traités, assiettes et articles cadeaux",
        "Objets promotionnels et articles personnalisés"
      ],
      en: [
        "Sublimation designs for compatible polyester textiles and sublimatable blanks",
        "Personalised designs for coated mugs, plates, and gift items",
        "Promotional gifts and branded merchandise"
      ]
    },
    equipment: {
      fr: "Imprimante sublimation Epson (08) — Pressage thermique assuré par la presse hydraulique automatique (13)",
      en: "Epson sublimation printer (08) — Heat pressing handled by automatic hydraulic heat press (13)"
    },
    prudence: {
      fr: "Nécessite des supports spécifiquement traités pour la sublimation.",
      en: "Requires suitable sublimation blanks and polymer-coated items."
    }
  },
  {
    id: "G",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><path d="M3 9h18M9 21V9"></path></svg>`,
    title: {
      fr: "Plastification et protection de documents",
      en: "Lamination and document protection"
    },
    shortDesc: {
      fr: "Protection thermique et durable de vos imprimés contre l'humidité, l'usure et les déchirures.",
      en: "Thermal and durable protection for prints against moisture, wear, and tears."
    },
    bulletPoints: {
      fr: [
        "Plastification thermique de documents format A4",
        "Plastification de certificats, menus, notices et feuilles volantes",
        "Lamination grand format pour affiches, plans et panneaux visuels"
      ],
      en: [
        "A4 document thermal lamination",
        "Lamination of certificates, menus, notices, and sheets",
        "Large-format lamination for posters, plans, and display graphics"
      ]
    },
    equipment: {
      fr: "6 plastifieuses A4 (03) et 1 grande lamineuse (05)",
      en: "Six A4 laminators (03) and one large laminating machine (05)"
    },
    prudence: {
      fr: "Sous réserve de la laize maximale de la machine et des épaisseurs de film disponibles.",
      en: "Subject to maximum machine width, thickness, and available film finishes."
    }
  },
  {
    id: "H",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>`,
    title: {
      fr: "Badges, cartes PVC et articles d'identification",
      en: "Badges, PVC cards and identification items"
    },
    shortDesc: {
      fr: "Façonnage de badges métalliques et découpe spécifique de cartes plastiques d'identification.",
      en: "Production of metal badges and specific shaping for plastic identification cards."
    },
    bulletPoints: {
      fr: [
        "Production de badges carrés en aluminium",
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
      fr: "Presse à badges carrés (02) et Découpeuse PVC octogonale (01)",
      en: "Square badge press (02) and octagonal PVC card cutter (01)"
    },
    prudence: {
      fr: "Dimensions de découpe et supports selon outillage disponible.",
      en: "Cutting dimensions and card stock subject to available tooling."
    }
  },
  {
    id: "I",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v8M8 6h8M6 10h12v4a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4v-4z"></path><rect x="4" y="18" width="16" height="4" rx="1"></rect></svg>`,
    title: {
      fr: "Tampons encreurs personnalisés",
      en: "Custom rubber stamps"
    },
    shortDesc: {
      fr: "Création de tampons d'entreprise et d'administration pour la validation officielle de vos documents.",
      en: "Manufacturing of business and administrative stamps for official document validation."
    },
    bulletPoints: {
      fr: [
        "Tampons commerciaux et professionnels d'entreprise",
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
      fr: "Formats de montures et couleurs d'encre selon disponibilité.",
      en: "Stamp case formats and ink colours subject to stock availability."
    }
  },
  {
    id: "J",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>`,
    title: {
      fr: "Broderie personnalisée et marquage textile",
      en: "Custom Embroidery and Textile Branding"
    },
    shortDesc: {
      fr: "Broderie mécanique de précision pour logos, écussons et lettrages élégants sur tous textiles.",
      en: "Precision mechanical embroidery for logos, badges, and elegant lettering on textiles."
    },
    bulletPoints: {
      fr: [
        "Broderie de logos personnalisés sur polos et T-shirts",
        "Broderie sur uniformes d'entreprise et tenues de travail",
        "Uniformes scolaires et marquage institutionnel",
        "Noms, initiales et lettrages personnalisés",
        "Broderie sur casquettes, chapeaux et sacs",
        "Vêtements de sport et tenues d'équipe",
        "Vêtements promotionnels et merchandising événementiel"
      ],
      en: [
        "Custom logo embroidery on polo shirts and T-shirts",
        "Corporate uniforms and workwear embroidery",
        "School uniforms and institutional branding",
        "Personalised names, initials, and lettering",
        "Embroidery on caps, hats, and bags",
        "Sportswear and teamwear embroidery",
        "Promotional clothing and event merchandise"
      ]
    },
    equipment: {
      fr: "Machine à broder (Équipement 14)",
      en: "Embroidery machine (Equipment 14)"
    },
    prudence: {
      fr: "Motifs soumis à la conversion en points de broderie et à l'épaisseur du tissu.",
      en: "Designs subject to embroidery digitising, stitch count, and fabric thickness."
    }
  }
];

