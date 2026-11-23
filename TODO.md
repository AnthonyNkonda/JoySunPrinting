# Registre des Éléments à Renseigner & Fournir (TODO)

Ce document répertorie l'ensemble des informations et ressources réelles en attente de fourniture pour la mise en ligne finale de Joysun Printing (Yaoundé).

---

## 1. Identité Visuelle & Logo Officiel
- [ ] **Logo officiel de Joysun Printing :** Fournir le fichier vectoriel (SVG recommandé ou PNG transparent haute résolution) pour remplacer le logo textuel/SVG actuel (`.site-logo-mark`).

---

## 2. Photographies d'Équipements (Dossier `./images/machines/`)
| N° Équipement | Désignation PDF | Statut Actuel | Action Requise |
| :---: | :--- | :--- | :--- |
| **06** | Stamp-making machine | Remplacé par illustration vectorielle neutre SVG (`stamp-making-machine.svg`) | Fournir une photographie réelle de la machine à fabriquer les tampons encreurs. |
| **11** | A4 Ricoh printer | Remplacé par illustration vectorielle neutre SVG (`a4-ricoh-printer.svg`) | Fournir une photographie réelle de l'imprimante A4 Ricoh. |

---

## 3. Coordonnées & Paramètres Généraux (`/js/config.js`)
Tous ces champs sont balisés `[À RENSEIGNER]` dans le code :
- [ ] **Numéro WhatsApp :** Format international sans le signe `+` (ex: `237XXXXXXXXX`) pour la réception des devis et messages.
- [ ] **Téléphone d'appel direct :** Numéro de ligne fixe ou mobile pour le lien `tel:` et l'affichage.
- [ ] **Adresse email :** Adresse professionnelle de réception (ex: `contact@domaine.cm`).
- [ ] **Adresse physique complète :** Rue, quartier et repères d'accès à Yaoundé (Cameroun).
- [ ] **Horaires d'ouverture :** Plages horaires d'accueil de l'atelier (du lundi au vendredi, samedi et dimanche).
- [ ] **Réseaux sociaux :** URLs officielles vers les comptes Facebook, Instagram et TikTok.

---

## 4. URL Définitive du Site (SEO & Données Structurées)
- [ ] **Nom de domaine de production :** Actuellement configuré par défaut sur `https://joysun.cm/`.  
  Dès confirmation du domaine final, mettre à jour :
  - `sitemap.xml` : balises `<loc>` et `<xhtml:link>`.
  - `robots.txt` : directive `Sitemap: https://.../sitemap.xml`.
  - Balises `<link rel="alternate" hreflang="...">` dans l'en-tête des 5 pages HTML.
  - Balises `<meta property="og:url">` sur les 5 pages.
  - Données structurées `<script type="application/ld+json">` (champ `"url"`) sur les 5 pages.

---

## 5. Images Orphelines Disponibles (`./images/unused/`)
Ces 3 images sont isolées et prêtes à être intégrées si l'inventaire évolue :
- `card-cutting-machine.png` (Découpeuse de cartes rectangulaire)
- `reduced-scale-laminating-machine.png` (Lamineuse format réduit)
- `a4-laminator.jpg` (Doublon de la plastifieuse A4)
