# Nom du framework

Mini-framework CSS et intégration de la maquette « Titre de la maquette ».
Projet du module Langages HTML & CSS avancés (ESGI, 3AW).

- **Site en ligne** : https://compte.github.io/depot/
- **Guide de style** : https://compte.github.io/depot/style-guide.html
- **Maquette** : [« Titre »](lien Figma Community) par Auteur, sous licence CC BY 4.0

## Membres et rôles

| Prénom Nom | Compte GitHub | Ce que je réalise |
|---|---|---|
| Matis Ngo | ton-compte-github | Page Ecommerce (`ecommerce-website.html`, `indexecommerce.html`) et composant `showcase` |
| … | … | … |

## Lancer le projet

Prérequis : Node.js 22 (LTS).

```bash
npm install
npm run dev
```

Le site est servi sur http://localhost:4173 et se reconstruit à chaque modification.

| Commande | Rôle |
|---|---|
| `npm run build` | Construit le site dans `dist/` |
| `npm run lint` | Stylelint et html-validate |
| `npm test` | Régression visuelle, axe et débordement (Playwright) |
| `npm run lighthouse` | Audit Lighthouse avec les seuils du projet |
| `npm run quality` | Tout ce qui précède, comme la CI |

Avant le premier `npm test` en local : `npx playwright install chromium`.
Les captures de référence sont produites par la CI (onglet Actions → « Qualité et déploiement » → Run workflow → cocher « Mettre à jour les captures »).

## Le framework

### Design tokens

Décrivez vos tokens (couleurs, typographie, espacements, rayons) et leur origine dans la maquette.

### Architecture

Décrivez vos couches (`@layer`) et l'organisation de `src/scss/`.

### Composants

| Composant | Classe ou élément | Interactif | Accessibilité vérifiée |
|---|---|---|---|
| Bouton | `.button` | non | focus visible, contraste |
| Showcase | `.showcase` | non | titres sans saut de niveau, textes alternatifs |
| … | … | … | … |

## Pages intégrées

1. Accueil (`index.html`)
2. …
3. …

## Accessibilité et qualité

Résultats Lighthouse, tests axe, vérifications au clavier et au lecteur d'écran.

## Bonus réalisés

…

## Usage de l'IA

Outils utilisés, pour quelles tâches, et ce que nous avons vérifié ou réécrit.



## Contribution de Bryan Martins

### Page réalisée

Page Pricing de la maquette Squarespace.

### Travail réalisé

- Création et mise en place des design tokens communs.
- Définition des couleurs au format OKLCH.
- Gestion des espacements, tailles de police et variables CSS.
- Participation à l'organisation de l'architecture Sass.
- Intégration de la police Arimo au format WOFF2.
- Reproduction de la page Pricing à partir de Figma.
- Adaptation de la page aux différentes tailles d'écran.

### Composants et fonctionnalités

- Cartes tarifaires réutilisables.
- Sélecteur de facturation annuelle et mensuelle.
- Mise à jour dynamique des prix en JavaScript.
- Tableau comparatif des offres.
- FAQ interactive avec details et summary.
- Section Enterprise.
- Boutons d'appel à l'action.

### Vérifications

- Stylelint : validé.
- HTML Validate : validé.
- Compilation du projet : validée.

### Utilisation de l'intelligence artificielle

ChatGPT a été utilisé pour accompagner le développement,
l'intégration de la maquette, la correction du code
et la résolution des erreurs.


## Contribution de Matis Ngo

### Page réalisée

Page Ecommerce de la maquette Squarespace (`ecommerce-website.html`), avec une page d'entrée (`indexecommerce.html`).

### Travail réalisé

- Intégration des 3 blocs de la page : hero, « Manage your online store » et « Connected commerce tools ».
- Reproduction de la page à partir de Figma.
- Extraction des images de la maquette (photos en AVIF, logos en PNG).
- Mise en page adaptée aux différentes tailles d'écran.
- HTML sémantique : lien d'évitement, un seul `h1`, titres sans saut de niveau, textes alternatifs.
- Pied de page citant la maquette, son auteur et sa licence.

### Composants et fonctionnalités

- Composant `showcase` : mise en page des blocs (zones claires et sombres, colonnes, fiche produit, carte d'expédition).
- Grille de logos qui s'adapte à la largeur de son conteneur (container query).
- Composants du framework utilisés : `header`, `button` et `quantity`.