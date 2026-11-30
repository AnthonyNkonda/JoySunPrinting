# Registre des Éléments à Renseigner & Fournir (TODO)

Ce document recense les ressources et informations restant à fournir pour la mise en production de Joysun Printing.

---

## 1. Polices Auto-Hébergées (`./fonts/`)
Aucun fichier de police n'étant présent dans `./fonts/`, le site utilise les piles de repli système (`size-adjust`) sans erreur réseau. À déposer en `.woff2` (ou `.otf`/`.ttf` convertis), puis décommenter les `@font-face` et les 2 `<link rel="preload">` du Hero (`Sexsmith` et `Suisse Int'l`) :
- [ ] `./fonts/suisse-intl.woff2` — Texte courant, interface, formulaires, boutons (vérifier accents : `é, è, ç, œ`)
- [ ] `./fonts/bebas-neue.woff2` — Grands titres de sections, lettres de catégorie `A`–`J`, chiffres (vérifier accents : `É, È, Ç`)
- [ ] `./fonts/sexsmith.woff2` — Titre principal du Hero (`h1`) et accents expressifs (vérifier accents : `é, è, ç, œ`)
- [ ] `./fonts/rene.woff2` — Sous-titres, accroches courtes (vérifier accents : `é, è, ç, œ`)

---

## 2. Identité Visuelle & Logo Officiel (`./images/brand/`)
- [ ] **Logo officiel de Joysun Printing :** Non téléchargeable depuis `joysun.cm` lors de l'indexation. Fournir le fichier SVG ou PNG haute résolution dans `./images/brand/` pour remplacer le monogramme actuel.

---

## 3. Photographies d'Équipements (`./images/machines/`)
- [ ] **06 — Stamp-making machine :** Remplacé par illustration SVG neutre (`stamp-making-machine.svg`). Fournir une photographie réelle.
- [ ] **11 — A4 Ricoh printer :** Remplacé par illustration SVG neutre (`a4-ricoh-printer.svg`). Fournir une photographie réelle.

---

## 4. Coordonnées Restant à Confirmer (`/js/config.js`)
Déjà repris depuis `https://joysun.cm/` :
- **Téléphone / WhatsApp :** `+237 693 04 88 81` (`237693048881`)
- **Adresse :** `Rond-Point Express, Yaoundé`

Restant en `[À RENSEIGNER]` (absents ou non confirmés sur `joysun.cm`) :
- [ ] **Téléphone secondaire :** À confirmer (non affiché sur `joysun.cm`).
- [ ] **Adresse e-mail officielle :** Fournir une adresse sur le domaine `@joysun.cm` (l'adresse `info@cirronyx.com` trouvée sur `joysun.cm` n'a pas été affichée car hors domaine).
- [ ] **Horaires d'ouverture :** Lundi-Vendredi, Samedi, Dimanche.
- [ ] **Réseaux sociaux :** URLs officielles Facebook, Instagram, TikTok.

---

## 5. Images Orphelines (`./images/unused/`)
- `card-cutting-machine.png`, `reduced-scale-laminating-machine.png`, `a4-laminator.jpg`

---

## 6. Page Réalisations (`realisations.html`)
- [x] **Hero Réalisations :** Mur d’images WebP en grille statique sans JavaScript, animé sur les appareils compatibles et remplacé par la mosaïque statique en mode réduit ou économe.
- [ ] **Images traitées :** 42 réalisations uniques générées dans `./images/realisation/thumbs/` (480 px WebP) et `./images/realisation/medium/` (1200 px WebP) sans modifier les originaux (`IMG_9956.webp` doublon de `IMG_9956.HEIC` ignoré).
- [ ] **Légendes éventuelles :** Les photos portent un `alt` générique bilingue (`Réalisation Joysun Printing n°X` / `Joysun Printing work #X`). Fournir des légendes spécifiques si souhaité.
# Génération et publication du site bilingue

- Pages françaises : `/index.html`, `/services.html`, `/equipements.html`, `/realisations.html`, `/devis.html`, `/contact.html`.
- Pages anglaises : mêmes noms dans `/en/`.
- Lancer depuis la racine : `node tools/prerender.js`.
- Relancer après toute modification de `js/lang/*.js`, `js/data/*.js`, `js/config.js` ou du contenu HTML source ; relire les 12 sorties et vérifier parité, liens, balisage JSON-LD et sitemap avant publication.
- Les règles robots autorisent explicitement les robots IA de recherche/réponse demandés. Le client peut changer ce choix, notamment pour distinguer exploration et entraînement.
- À faire manuellement avant publication : confirmer téléphone secondaire et URL des profils sociaux; vérifier/redéployer les fiches des réseaux et le Google Business Profile; configurer les redirections 301 de l'ancien hébergeur après vérification de son inventaire d'URL.
- `/llms.txt` est un fichier informatif expérimental : son effet sur la découverte ou les citations des systèmes d'IA n'est pas garanti.
