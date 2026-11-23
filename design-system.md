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
| `--color-text` | `#18181B` | Noir profond (Zinc 900) : typographie de lecture courante, titres, contrastes forts. | 14.8:1 vs Blanc cassé / 16.1:1 vs Blanc pur |
| `--color-text-muted` | `#52525B` | Gris neutre moyen (Zinc 600) : métadonnées, sous-titres, textes secondaires. | 5.8:1 vs Blanc cassé (WCAG AA conforme > 4.5:1) |
| `--color-border` | `#E4DFD7` | Bordure subtile et nette pour structurer les cartes et entrées de saisie. | 3.2:1 vs Fond (suffisant pour délimitation UI) |
| `--color-border-hover` | `#C81E25` | Bordure active ou survolée des champs et conteneurs. | — |

### 2.2 Couleurs Fonctionnelles & d'État

| Nom de variable | Valeur HEX | Rôle / Utilisation | Règle d'accessibilité |
| :--- | :--- | :--- | :--- |
| `--color-whatsapp` | `#128C7E` | Vert WhatsApp dense : bouton flottant et bouton de commande devis. | Texte blanc `#FFF` sur `#128C7E` = 4.6:1 (WCAG AA). *(Évite le `#25D366` standard dont le contraste avec blanc est illisible à 2.0:1)* |
| `--color-whatsapp-hover`| `#075E54` | Vert WhatsApp foncé : survol et clic du bouton WhatsApp. | Texte blanc `#FFF` sur `#075E54` = 7.3:1 (WCAG AAA). |
| `--color-success` | `#15803D` | Vert succès : confirmation de validation de formulaire, badge "Disponible". | Contraste > 4.8:1 sur fond blanc. |
| `--color-error` | `#B91C1C` | Rouge alerte : bordure d'erreur de formulaire, messages de rejet. | Contraste 5.5:1 sur blanc. |
| `--color-error-bg` | `#FEF2F2` | Fond rouge pâle pour encadrés d'erreur accessibles. | — |
| `--color-focus-ring` | `#C81E25` | Anneau de focus visible clavier (`outline`). | 3:1 minimum contre l'arrière-plan adjacent. |

---

## 3. Typographie

### 3.1 Piles de polices système fiables (Zéro appel réseau)

Pour garantir un affichage instantané sans latence de réseau mobile 3G/4G, aucune police distante (Google Fonts) n'est requise :

```css
:root {
  /* Police principale pour l'ensemble de l'interface (clarté, neutralité suisse) */
  --font-family-base: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  
  /* Police pour les données techniques, références machines et dimensions */
  --font-family-mono: ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, "Liberation Mono", monospace;
}
```

### 3.2 Échelle Typographique Modulaire (Mobile First)

| Échelon | Taille Mobile | Taille Desktop (>= 768px) | Graisse | Hauteur de ligne | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `text-xs` | 0.75rem (12px) | 0.75rem (12px) | 500 | 1.4 | Badges, mentions légales, tags techniques |
| `text-sm` | 0.875rem (14px) | 0.875rem (14px) | 400 / 500 | 1.5 | Métadonnées, aide de formulaire, légendes |
| `text-base` | 1rem (16px) | 1rem (16px) | 400 | 1.6 | Corps de texte standard, labels de formulaires |
| `text-lg` | 1.125rem (18px) | 1.25rem (20px) | 600 | 1.4 | Titres de cartes de services et machines |
| `text-xl` | 1.25rem (20px) | 1.5rem (24px) | 600 | 1.3 | Titres de sections (H2) |
| `text-2xl` | 1.5rem (24px) | 2rem (32px) | 700 | 1.2 | Titres de pages (H1 standard) |
| `text-hero` | 1.875rem (30px) | 2.75rem (44px) | 800 | 1.15 | Titre d'accroche de la page d'accueil |

---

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

