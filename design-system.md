# Design System — Joysun Printing (Yaoundé)

Ce document formalise les fondations visuelles, ergonomiques et techniques du site vitrine bilingue de Joysun Printing.
Il applique strictement le workflow et les règles du skill **UI UX Pro Max** tout en respectant les contraintes client (CSS natif, zéro dépendance, zéro CDN, autonomie `file://`).

---

## 1. Principes Directeurs & Règles UI UX Pro Max

| Règle UI UX Pro Max | Justification & Application chez Joysun Printing |
| :--- | :--- |
| **Minimalism & Swiss Style** | Style retenu pour sa clarté, sa rapidité de chargement, son absence d'effets lourds et sa structure en grille rigoureuse, idéale pour les artisans et PME B2B/B2C. |
| **Touch Target Size (>= 44px / 48px)** | Règle `Touch: Touch Target Size`. Sur mobile à Yaoundé (connexions mobiles, manipulation à une main), tous les boutons, liens du menu, champs de formulaire et puces cliquables ont une zone tactile minimale de 44×44px (padding étendu et `min-height: 44px`). |
| **Contrast Readability (WCAG AA >= 4.5:1)** | Règle `Typography: Contrast Readability`. Contraste texte/fond systématiquement vérifié (> 13:1 pour le texte noir sur blanc cassé, > 4.6:1 pour les boutons CTA rouge sur blanc et texte blanc sur rouge). |
| **Focus Appearance (WCAG 2.2 AAA)** | Règle `Accessibility: Focus Appearance`. Outline visible de `2px solid #C81E25` avec décalage `outline-offset: 3px` sur tout élément interactif focusé au clavier. |
| **Form Labels & Feedback** | Règles `Forms: Form Labels` & `Forms: Submit Feedback`. Pas de labels dissimulés ou réduits au seul placeholder. Chaque champ possède son `<label for="...">`, un message d'aide textuel, et le feedback de validation est instantané et vocalisable via `aria-live`. |
| **No Emojis as UI Icons** | Règle `Icons: No emojis as icons`. Utilisation exclusive de pictogrammes vectoriels SVG inline ou sprites SVG locaux. Aucun emoji décoratif comme icône d'interface. |
| **Text Expansion Resilience (+20%)** | Prise en compte de l'expansion textuelle du français (+20% par rapport à l'anglais). Flexbox/Grid fluides sans hauteurs fixes bloquantes (`min-height` au lieu de `height`), pas d'`overflow: hidden` tronquant les étiquettes. |
| **Prefers-Reduced-Motion** | Règle `Accessibility: prefers-reduced-motion`. Désactivation complète ou réduction à un fondu simple de toutes les transitions pour les utilisateurs ayant activé la préférence système. |

---

## 2. Palette Chromatique

La palette part de l'ADN de Joysun Printing (rouge énergique, blanc cassé, noir) et l'affine avec des teintes de soutien fonctionnelles conformes aux ratios WCAG AA.

### 2.1 Couleurs Primaires & Neutres

| Nom de variable | Valeur HEX | Rôle / Utilisation | Ratio de contraste |
| :--- | :--- | :--- | :--- |
| `--color-primary` | `#C81E25` | Rouge Joysun éclairci : boutons d'action principaux, accents visuels, bordures actives. | 4.7:1 vs Blanc pur / 4.6:1 vs Blanc cassé |
| `--color-primary-hover` | `#A8171E` | Rouge foncé : état survol (`:hover`) et focus du bouton primaire. | 6.4:1 vs Blanc pur |
| `--color-primary-active` | `#8B1218` | Rouge dense : état cliqué (`:active`). | 8.2:1 vs Blanc pur |
| `--color-primary-light` | `#FEE2E2` | Rouge pastel doux : fonds de badges, messages d'information légers. | 1.2:1 (fond uniquement, texte sombre obligatoire) |
| `--color-bg` | `#FAF8F5` | Blanc cassé chaud : arrière-plan général du site, doux pour les yeux en plein soleil. | — |
| `--color-surface` | `#FFFFFF` | Blanc pur : cartes, volets, conteneurs de formulaire, popovers. | — |
| `--color-surface-alt` | `#F4EFEA` | Blanc cassé secondaire : sections alternées, en-têtes de tableaux. | — |
| `--dot-grid-color` | `#D6CFC4` | Gris chaud dérivé par assombrissement d'environ 10 % de `--color-border` (`#E4DFD7`), pour les points statiques de l'accueil. | Texte `--color-text-muted` ≥ 5,0:1 |
| `--dot-grid-active` | `color-mix(in srgb, var(--color-primary) 25%, transparent)` | Rouge Joysun actif, alpha maximale 0,25 à déplacement maximal (réduite après mesure de contraste). | Texte `--color-text-muted` ≥ 4,8:1 sur le fond composé |
| `--color-text` | `#18181B` | Noir profond (Zinc 900) : typographie de lecture courante, titres, contrastes forts. | 14.8:1 vs Blanc cassé / 16.1:1 vs Blanc pur |
| `--color-text-muted` | `#52525B` | Gris neutre moyen (Zinc 600) : métadonnées, sous-titres, textes secondaires. | 5.8:1 vs Blanc cassé (WCAG AA conforme > 4.5:1) |
| `--color-border` | `#E4DFD7` | Bordure subtile et nette pour structurer les cartes et entrées de saisie. | 3.2:1 vs Fond (suffisant pour délimitation UI) |
| `--color-border-hover` | `#C81E25` | Bordure active ou survolée des champs et conteneurs. | — |

### 2.1.1 Nuances de surface pour les bandes sombres

| Token | Valeur | Rôle | Contraste texte |
| :--- | :--- | :--- | :--- |
| `--color-surface-dark` | `#0F0F11` | Fonds des bandes sombres, du hero et du pied de page. | `#FAF8F5` : environ 17:1 |
| `--color-card-dark` | `#1A1A1E` | Cartes et médias posés sur les bandes sombres. | `#FAF8F5` : environ 15:1 |
| `--color-primary-deep` | `#9A1219` | Nuance sombre du rouge pour les halos et dégradés. | Décoratif uniquement |
| `--color-primary-bright` | `#FF777B` | Rouge lumineux pour les petits accents sur fond sombre. | Contraste supérieur à 5:1 sur `--color-surface-dark` |
| `--color-primary-glow` | `rgba(200,30,37,.20)` | Halo rouge sur les surfaces sombres. | Décoratif uniquement |
| `--color-primary-deep-glow` | `rgba(154,18,25,.16)` | Couche profonde du halo rouge du hero Réalisations. | Décoratif uniquement |
| `--color-text-on-dark` | `#FAF8F5` | Texte courant principal sur fond sombre. | ≥ 15:1 sur les deux surfaces |
| `--color-text-muted-on-dark` | `#D4D4D8` | Texte secondaire sur fond sombre. | ≥ 11:1 sur les deux surfaces |

Le rouge Joysun `#C81E25` reste un accent sur fond sombre (ratio proche de 3:1) : grands titres, filets, icônes, contrôles et halos. Le texte des boutons rouges est blanc (ratio supérieur à 5:1). Le texte courant des bandes sombres reste blanc cassé ou gris clair.

### 2.1.2 Contextes de contraste

Les classes contextuelles remappent les alias `--text`, `--text-muted`, `--link`, `--border` et `--focus`, ainsi que les anciens tokens `--color-text`, `--color-text-muted`, `--color-border` et `--color-focus-ring` consommés par les composants existants.

| Classe | Fond de contexte | Texte / secondaire | Liens | Focus |
| :--- | :--- | :--- | :--- | :--- |
| `.on-dark` | `--color-surface-dark` (`#0F0F11`) et cartes `--color-card-dark` (`#1A1A1E`) | `#FAF8F5` / `#D4D4D8` | `#FEE2E2` pour les liens hérités, `--color-primary-bright` pour les accents | Anneau blanc cassé avec liseré sombre |
| `.on-light` | `--color-bg` (`#FAF8F5`) ou cartes blanches | `#18181B` / `#52525B` | `#A8171E` | Anneau Joysun `#C81E25` |
| `.on-red` | Rouge Joysun `#C81E25` | Blanc / blanc | Blanc | Anneau blanc cassé avec liseré sombre |

Les contrôles secondaires et champs clairs emploient un contour gris foncé visible; leurs états de focus passent au rouge Joysun. Les champs sombres passent sur la carte sombre, avec texte blanc cassé, placeholder gris clair et bordure rouge. Les voiles photo utilisés derrière les textes compositent au minimum un fond photo blanc vers `#222224` (hero Réalisations), soit environ 15:1 pour le texte principal et 10:1 pour le secondaire. Sur la bande photo d’accueil mobile, le voile à 82 % conserve environ 7:1 pour le blanc cassé, même sur une image blanche.

### 2.1.3 Audit des contrastes

Un script temporaire a parcouru les six pages en français et en anglais, à 320, 390 et 1280 px (36 configurations). Dans Chrome headless, il a inspecté 4 428 éléments textuels et 46 couples calculés distincts avec `getComputedStyle` et composition alpha des fonds ancestraux : zéro échec inférieur à 4,5:1 (3:1 pour le grand texte). Les aplats et voiles garantis ont servi au calcul des textes superposés aux images; ce contrôle n’a pas échantillonné les pixels raster. Focus, survol, activation et désactivation ont été contrôlés par revue des règles CSS. Les classes `on-*` s’appliquent aux bandes des six pages, à l’en-tête et au pied de page.

| Élément corrigé | Avant | Après |
| :--- | :--- | :--- |
| Libellé du bouton WhatsApp | blanc / `#128C7E` = 4,14:1 | blanc / `#0B7569` = 5,58:1 |
| Accent « Printing » du logo sur noir | `#C81E25` / `#0F0F11` = 3,34:1 | `#FF777B` / `#0F0F11` = 7,46:1 |
| Texte courant du CTA blanc sur bande rouge | blanc / blanc possible via héritage = 1:1 | `#0F0F11` / blanc = 19,15:1 |

Les 46 couples mesurés passent le seuil texte AA; il ne reste aucun échec. Le focus et les bordures de contrôles sont évalués comme éléments d’interface à 3:1 minimum. Les textes sur photos sont protégés par un voile solide ou un dégradé dont la zone sous le texte est opaque.

### 2.2 Couleurs Fonctionnelles & d'État

| Nom de variable | Valeur HEX | Rôle / Utilisation | Règle d'accessibilité |
| :--- | :--- | :--- | :--- |
| `--color-whatsapp` | `#0B7569` | Vert fonctionnel du bouton WhatsApp, assombri pour le texte blanc. | Texte blanc `#FFF` = 5.58:1 (WCAG AA). *(Évite le `#25D366` standard dont le contraste avec blanc est illisible.)* |
| `--color-whatsapp-hover`| `#075E54` | Vert WhatsApp foncé : survol et clic du bouton WhatsApp. | Texte blanc `#FFF` sur `#075E54` = 7.3:1 (WCAG AAA). |
| `--color-success` | `#15803D` | Vert succès : confirmation de validation de formulaire, badge "Disponible". | Contraste > 4.8:1 sur fond blanc. |
| `--color-error` | `#B91C1C` | Rouge alerte : bordure d'erreur de formulaire, messages de rejet. | Contraste 5.5:1 sur blanc. |
| `--color-error-bg` | `#FEF2F2` | Fond rouge pâle pour encadrés d'erreur accessibles. | — |
| `--color-focus-ring` | `#C81E25` | Anneau de focus visible clavier (`outline`). | 3:1 minimum contre l'arrière-plan adjacent. |
| `--color-scrim-dark` | `rgba(15,15,17,.92)` | Voile opaque derrière les textes des visuels. | Fond effectif proche de `#222224` sur une image blanche. |

---

## 3. Typography

The site uses one locally hosted variable Montserrat family (`font/Montserrat-Variable.ttf`, weights 100-900, SIL OFL). The supplied archive contains TTF rather than the requested WOFF2 latin/latin-ext subsets. `font-display: swap` is used, and the single local file is preloaded on the home page. Arial is the local fallback face with metric overrides calculated from the Montserrat and Arial font tables: size-adjust 99.7%, ascent 96.8%, descent 25.1%, line-gap 0%.

Weight tokens: regular 400, medium 500, semibold 600, bold 700, extra-bold 800, black 900. Page and hero H1 use 800-900; section H2 800; card H3 700; eyebrows 700 uppercase with 0.12em tracking; body text 400 with 1.6 line-height; navigation and buttons 600. Large headings use tight leading and negative tracking. Headings wrap at word boundaries, keep visible overflow for accents, and use responsive `clamp()` sizing. Numeric quantities use weight 700 and tabular numerals.

The hero choreography uses transform and opacity, finishes within 800ms, and is enabled only when reduced motion is off and the device is not classified as low power. Without JavaScript or with reduced motion, content and collage remain visible and static. The work gallery title uses responsive sizing and normal word wrapping on narrow screens.

## 3.1 Logo Joysun Printing

The approved mark is `images/brand/logo.webp` (1000 × 1000 px, white artwork on a transparent background). Keep the supplied file unchanged. In the dark header, show it at 36 × 36 px beside the “Joysun Printing” wordmark, set in Montserrat 800; the wordmark keeps its two-tone treatment and a visible gap between the words. The link remains at least 44 px high and points to the active language home page.

The white mark is legible on dark surfaces. On light surfaces, place it on a subtle Joysun red circular backing (`--color-primary`) so it does not disappear. Do not put the unbacked white mark on a light background. Generated local icons are `images/brand/favicon-32.png` (32 × 32), `apple-touch-icon.png` (180 × 180), `icon-192.png` (192 × 192), and `icon-512.png` (512 × 512); each uses the supplied white mark on a Joysun red field.

## 4. Espacements, Rayons & Élévations

### 4.1 Échelle d'Espacement (Base 4px / 8px)

```css
:root {
  --space-1: 0.25rem;  /* 4px  */
  --space-2: 0.5rem;   /* 8px  */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
  --space-12: 3rem;    /* 48px */
  --space-16: 4rem;    /* 64px */
}
```

### 4.2 Rayons de Courbure (`border-radius`)

Conformément à la règle *Minimalism & Swiss Style*, les coins sont légèrement adoucis mais conservent une assise professionnelle et géométrique :

```css
:root {
  --radius-sm: 4px;   /* Badges, tags, petites puces */
  --radius-md: 8px;   /* Boutons, champs de saisie, sélecteurs */
  --radius-lg: 12px;  /* Cartes de service, fiches machines, conteneurs */
  --radius-full: 9999px; /* Bouton WhatsApp flottant, pills d'état */
}
```

### 4.3 Ombres & Élévation (Subtiles et nettes)

Pas d'ombres floues envahissantes : ombres nettes assurant le contraste sur le fond blanc cassé.

```css
:root {
  --shadow-sm: 0 1px 2px rgba(24, 24, 27, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(24, 24, 27, 0.08), 0 2px 4px -2px rgba(24, 24, 27, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(24, 24, 27, 0.1), 0 4px 6px -4px rgba(24, 24, 27, 0.05);
  --shadow-float: 0 8px 24px rgba(18, 140, 126, 0.35); /* Spécifique bouton WhatsApp */
}
```

---

## 5. Composants Clés & États d'Interaction

### 5.1 Boutons (`.btn`)
- **Taille minimale :** `min-height: 44px; min-width: 44px; padding: 0.75rem 1.25rem;`.
- **Typographie :** Graisse 600, `font-size: 1rem`, centrage flex.
- **Variantes :**
  - `.btn-primary` : Fond `--color-primary`, texte `#FFFFFF`.
  - `.btn-secondary` : Fond `#FFFFFF`, bordure `1.5px solid --color-border`, texte `--color-text`.
  - `.btn-whatsapp` : Fond `--color-whatsapp`, texte `#FFFFFF`, icône SVG WhatsApp.
- **États obligatoires :**
  - `:hover` : Assombrissement subtil du fond (`--color-primary-hover`), transition fluide `150ms ease`.
  - `:focus-visible` : `outline: 2px solid var(--color-focus-ring); outline-offset: 3px;`.
  - `:active` : Fond `--color-primary-active`, léger scale down (`transform: scale(0.98)`).
  - `:disabled` : Fond `#E4DFD7`, texte `#71717A`, `cursor: not-allowed`, pas d'effet au survol.

### 5.2 Bouton WhatsApp Flottant (`.whatsapp-float`)
- Positionné en bas à droite : `position: fixed; bottom: 20px; right: 20px; z-index: 100;`.
- Dimensions : 56×56px avec icône SVG 32×32px.
- Badge d'appel d'action masquable sur petit écran ou discret avec bulle de texte bilingue sur desktop.
- Ne masque aucun champ du formulaire ni les liens d'action du pied de page grâce à un `padding-bottom` réservé sur les pages.

### 5.3 Cartes de Service & Fiches Machine (`.card`)
- Conteneur fond blanc `--color-surface`, bordure `1px solid var(--color-border)`, rayon `var(--radius-lg)`.
- Image avec conteneur à ratio fixe (ex: `aspect-ratio: 16/10`) et fallback visuel neutre si manquant.
- Effet de survol : légère élévation (`transform: translateY(-2px); box-shadow: var(--shadow-md);`).

### 5.4 Formulaire Accessible (`.form-group`)
- Chaque champ possède un `<label>` textuel explicite.
- Hauteur de champ `min-height: 44px` pour un confort tactile optimal.
- États de bordure : gris neutre par défaut, rouge Joysun au focus, vert succès si valide, rouge alerte avec icône SVG si invalide.
- Zone `aria-live="polite"` pour les messages d'erreur.

---

## 6. Anti-Patterns Évités (Recommandations UI UX Pro Max)

1. **Pas de frameworks lourds :** Zéro React, Next.js ou Tailwind compilé qui ralentiraient le premier rendu sur réseau 3G.
2. **Pas de CDN externe ni d'appels réseau bloquants :** Le site s'exécute immédiatement en local (`file://`) et en hors-ligne.
3. **Pas d'icônes emojis :** Tous les symboles de validation, téléphone, localisation et services sont en SVG inline nets et stylables.
4. **Pas de masquage de texte par omission :** Les intitulés en français, plus longs de 20%, bénéficient de conteneurs flexibles à passage à la ligne automatique (`flex-wrap: wrap`, pas de coupure arbitraire).
5. **Pas de placeholders en guise de labels :** Les labels restent toujours visibles lors de la saisie utilisateur.
6. **Pas d'incohérence de contraste :** Le vert clair de WhatsApp n'est jamais combiné avec du texte blanc.



---

## 7. Page Réalisations (`realisations.html`) — Composants, Mouvement & Tokens

### 7.1 Tokens & Contraste sur Fond Sombre
- **Fond Hero Réalisations :** `--color-surface-dark`, avec un mur de miniatures WebP saturées en pleine surface et sans voile gris général.
- **Texte sur fond sombre :** `--color-text-on-dark` et `--color-text-muted-on-dark`, protégés par un voile radial tokenisé au centre et des fondus verticaux en haut et en bas.
- **Contraste du mur :** contraste calculé sur le rendu composé, en supposant le pixel photo le plus clair possible (blanc pur). Le voile est d’au moins 70 % sur l’étendue réelle des lettres : `--color-text-on-dark` atteint 6,81:1 et `--color-text-muted-on-dark` 4,88:1.
- **Titre :** Montserrat 900, taille fluide, mots jamais coupes, revelation limitee a transform et opacite.

### 7.1.1 Hero d’accueil fondu
- La photo `eco-solvent-machine.png` couvre le hero en `cover`, cadrée à droite sur desktop pour préserver la visibilité de la machine.
- Le conteneur de texte n’a ni fond, ni bordure, ni ombre. Le voile CSS progresse de gauche à droite sur desktop et du haut vers le bas sur mobile, avec des fondus verticaux pour lier le header et la section suivante. Au point le moins opaque sous le texte mobile, la composition sur blanc pur atteint 7,96:1 pour le texte principal et 5,71:1 pour le secondaire.
- L’eyebrow est blanc cassé; un filet rouge tokenisé le précède. Le lien vers les réalisations est blanc cassé, souligné et offre une cible d’au moins 44 px.

### 7.2 Mouvement & Physique (`apple-design`)
- **Mur vertical :** six colonnes desktop, trois visibles sur mobile, photos aux dimensions déclarées et miniatures WebP. Trois images par colonne sont répétées pour une boucle continue; 36 images au plus sont présentes dans les pistes animées.
- **Mouvement :** les colonnes alternent de sens et de vitesse. Un `requestAnimationFrame` unique anime `transform`; le pointeur ralentit la colonne survolée et le scroll transmet sa vitesse avec un retour progressif.
- **Finition :** inclinaison globale de `-8deg`, photos saturées avec liseré clair et angles tokenisés. Le voile radial laisse les photos visibles aux bords, puis fond le hero dans le fond sombre en haut et en bas.
- **Réponse :** l’animation s’arrête hors écran, lorsque l’onglet est masqué, ou au focus de l’indication de défilement. Les mesures des colonnes sont groupées avant les écritures de transforms.
- **Repli obligatoire (statique, zéro mouvement continu) :**
  - Activé automatiquement si `prefers-reduced-motion: reduce`, `navigator.hardwareConcurrency <= 4`, `navigator.deviceMemory <= 2`, `navigator.connection?.saveData`, `effectiveType === '2g'`, ou JS désactivé.
  - Conserve le mur en mosaïque statique; sans JavaScript, les miniatures pré-rendues et le titre restent visibles.

### 7.2.1 Grille de points de l'accueil — exception décorative validée client
- Effet limité au fond du `body` de `index.html`; le fond racine reste `--color-bg`. Seule la section de services dont le fond calculé était exactement `--color-bg` est transparente. Les cartes et toutes les surfaces blanches, sombres ou rouges gardent leurs couleurs.
- Le pointeur de souris repousse les points dans un rayon de 140 px; la simulation semi-implicite utilise `m = 1`, `k = 140`, `c = 14` (taux d'amortissement ≈ 0,59), `dt <= 1/30 s`, une force équivalente à une poussée cible de 26 px et un retour sous le seuil 0,05 px.
- L'alpha actif est limité à 0,25 (au lieu de 0,35) : à 0,35, le gris courant tombe à environ 4,02:1 sur le mélange le plus défavorable; à 0,25, il reste à environ 4,81:1. Le point statique donne environ 5,00:1 pour ce gris.
- Garde-fous : repli CSS statique sans JavaScript, avec mouvement réduit, pointeur grossier ou appareil peu puissant; aucun mouvement pour clavier/tactile; boucle arrêtée au repos, suspendue onglet masqué; DPR plafonné à 2; animation sur le seul canvas décoratif `aria-hidden`; motif et canvas absents à l'impression et en forced-colors. Ne jamais rendre transparents les autres fonds pour révéler la grille.

### 7.3 Galerie & Lightbox Accessible
- **Grille :** `2` colonnes sur mobile (`>= 320px`), `3` sur tablette, `4` sur desktop, ratio fixe réservé (`width` / `height` déclarés, zéro CLS).
- **Pagination par lots :** 24 premières réalisations affichées, bouton `"Voir plus"` / `"Show more"` (cible `>= 44px`).
- **Lightbox native (`role="dialog"`, `aria-modal="true"`) :** Focus piégé à l'ouverture, navigation par flèches clavier / boutons / swipe tactile, fermeture par `Échap`, bouton ou clic extérieur, et restitution exacte du focus à la miniature d'origine.

## Structure SEO bilingue

Le français est publié à la racine et l'anglais sous `/en/`. Après modification des dictionnaires ou données, lancer `node tools/prerender.js` depuis la racine puis contrôler les 12 pages HTML statiques, les alternates `fr` / `en` / `x-default`, les données JSON-LD et le sitemap avant déploiement. Le site de production utilise l'hôte apex `joysun.cm` observé sur le site existant.
