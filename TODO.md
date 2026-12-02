# Registre des Éléments à Renseigner & Fournir (TODO)

Ce document recense les ressources et informations restant à fournir pour la mise en production de Joysun Printing.

---

## 1. Montserrat font files

The Montserrat archive supplied by the client contains the variable TTF and SIL OFL license. The site uses the extracted local variable font at `font/Montserrat-Variable.ttf`; no runtime font requests leave the site. The original archive is retained. The archive does not include the requested latin/latin-ext WOFF2 subsets; convert and subset the variable font if WOFF2 delivery is required.

## 2. Photographies d'Équipements (`./images/machines/`)

---

## 3. Coordonnées Restant à Confirmer (`/js/config.js`)
Déjà repris depuis `https://joysun.cm/` :
- **Téléphone / WhatsApp :** `+237 693 04 88 81` (`237693048881`)
- **Adresse :** `Rond-Point Express, Yaoundé`

Restant en `[À RENSEIGNER]` (absents ou non confirmés sur `joysun.cm`) :
- [ ] **Téléphone secondaire :** À confirmer (non affiché sur `joysun.cm`).
- [ ] **Adresse e-mail officielle :** Fournir une adresse sur le domaine `@joysun.cm` (l'adresse `info@cirronyx.com` trouvée sur `joysun.cm` n'a pas été affichée car hors domaine).

- [ ] **Réseaux sociaux :** URLs officielles Facebook, Instagram, TikTok.

---

## 5. Images Orphelines (`./images/unused/`)
- `card-cutting-machine.png`, `reduced-scale-laminating-machine.png`, `a4-laminator.jpg`

---

## 6. Page Réalisations (`realisations.html`)
- [x] **Hero Réalisations :** Mur d’images WebP en grille statique sans JavaScript, animé sur les appareils compatibles et remplacé par la mosaïque statique en mode réduit ou économe.
- [ ] **Images traitées :** 42 réalisations conservées en WebP dans `./images/realisation/medium/`; les sources HEIC/JPEG et le dossier de vignettes ont été retirés du dépôt, et les références utilisent les rendus medium.
- [ ] **Légendes éventuelles :** Les photos portent un `alt` générique bilingue (`Réalisation Joysun Printing n°X` / `Joysun Printing work #X`). Fournir des légendes spécifiques si souhaité.
# Génération et publication du site bilingue

- Pages françaises : `/index.html`, `/services.html`, `/equipements.html`, `/realisations.html`, `/devis.html`, `/contact.html`.
- Pages anglaises : mêmes noms dans `/en/`.
- Lancer depuis la racine : `node tools/prerender.js`.
- Relancer après toute modification de `js/lang/*.js`, `js/data/*.js`, `js/config.js` ou du contenu HTML source ; relire les 12 sorties et vérifier parité, liens, balisage JSON-LD et sitemap avant publication.
- Les règles robots autorisent explicitement les robots IA de recherche/réponse demandés. Le client peut changer ce choix, notamment pour distinguer exploration et entraînement.
- À faire manuellement avant publication : confirmer téléphone secondaire et URL des profils sociaux; vérifier/redéployer les fiches des réseaux et le Google Business Profile; configurer les redirections 301 de l'ancien hébergeur après vérification de son inventaire d'URL.
- `/llms.txt` est un fichier informatif expérimental : son effet sur la découverte ou les citations des systèmes d'IA n'est pas garanti.
