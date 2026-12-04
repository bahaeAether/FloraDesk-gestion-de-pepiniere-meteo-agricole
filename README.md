# 🌿 FloraDesk — Gestion de pépinière

## 📋 Présentation

**FloraDesk** est une application web de gestion de pépinière permettant de gérer facilement un inventaire de plantes et de consulter les conditions météorologiques pour différentes villes.

L'application propose un tableau de bord avec des indicateurs clés, une gestion complète des plantes (ajout, modification et suppression), ainsi qu'un système de recherche, de filtrage, de tri et de pagination.

Elle intègre également une fonctionnalité météorologique permettant d'obtenir les conditions actuelles d'une ville et des conseils adaptés pour l'arrosage des plantes.

## ✨ Fonctionnalités

### 📊 Tableau de bord

- Affichage du nombre total de références.
- Calcul de la quantité totale de plantes en stock.
- Calcul de la valeur totale du stock en DH.
- Mise à jour automatique des indicateurs après chaque modification de l'inventaire.

### 🌱 Gestion de l'inventaire

- Affichage des plantes sous forme de cartes.
- Ajout de nouvelles plantes à travers une fenêtre modale.
- Modification des informations d'une plante.
- Suppression d'une plante avec confirmation.
- Validation des champs du formulaire.
- Validation des URL d'images.
- Affichage d'une image de remplacement lorsqu'une image est indisponible.
- Identification des plantes dont le stock est critique (quantité inférieure ou égale à 5).

### 🔎 Recherche, filtrage et tri

- Recherche par nom commun ou nom scientifique.
- Filtrage par catégorie.
- Tri par nom (A-Z et Z-A).
- Tri par prix croissant ou décroissant.
- Tri par quantité.
- Combinaison des différents critères de recherche et de filtrage.
- Messages adaptés lorsqu'aucun résultat n'est trouvé.

### 📄 Pagination

- Affichage de 12 plantes maximum par page.
- Navigation avec les boutons Précédent et Suivant.
- Navigation directe grâce aux numéros de pages.
- Mise à jour de la pagination selon les résultats filtrés.

### 🌤️ Météo agricole

- Recherche d'une ville.
- Récupération des coordonnées géographiques.
- Consultation des conditions météorologiques actuelles.
- Affichage de la température, des précipitations et de la vitesse du vent.
- Conseils d'arrosage adaptés aux conditions météorologiques.
- Gestion des états de chargement et des erreurs.
- Possibilité de relancer une requête en cas d'erreur.

### 💾 Stockage persistant

- Utilisation de `localStorage` pour conserver l'inventaire des plantes.
- Sauvegarde automatique après l'ajout, la modification ou la suppression d'une plante.
- Utilisation de `sessionStorage` pour conserver les préférences de recherche, de filtrage, de tri et la ville météo.
- Restauration des valeurs sauvegardées après actualisation de la page.

## 🛠️ Technologies utilisées

| Technologie       | Utilisation                                        |
| ----------------- | -------------------------------------------------- |
| HTML5             | Structure et sémantique de l'application           |
| CSS3              | Mise en page, styles et responsive design          |
| JavaScript (ES6+) | Logique et interactions                            |
| Fetch API         | Récupération des données JSON et des données météo |
| Open-Meteo API    | Géocodage et prévisions météorologiques            |
| localStorage      | Persistance de l'inventaire                        |
| sessionStorage    | Conservation des préférences utilisateur           |
| Git & GitHub      | Gestion de versions et hébergement du code         |

Aucun framework JavaScript n'est utilisé.

## 📁 Structure du projet

```text
FloraDesk-gestion-de-pepiniere-meteo-agricole/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── plants.js
│   ├── inventory.js
│   ├── weather.js
│   ├── validation.js
│   └── storage.js
│
├── data/
│   └── plants.json
│
├── assets/
│   └── images/
│       └── plant-placeholder.png
│
└── README.md
```

## 🚀 Installation et lancement

### 1. Cloner le dépôt

```bash
git clone https://github.com/bahaeAether/FloraDesk-gestion-de-pepiniere-meteo-agricole
```

### 2. Accéder au dossier du projet

```bash
cd FloraDesk-gestion-de-pepiniere-meteo-agricole
```

### 3. Lancer l'application

FloraDesk est une application web statique. Aucun processus de compilation ou installation de dépendances n'est nécessaire.

Vous pouvez lancer le projet avec une extension comme **Live Server** dans Visual Studio Code.

Ouvrez ensuite l'application dans votre navigateur à l'adresse locale fournie par Live Server.

> **Remarque :** Il est recommandé d'utiliser un serveur local plutôt que d'ouvrir directement `index.html`, car l'application utilise Fetch API pour charger les données JSON.

## 🌐 APIs utilisées

### Open-Meteo Geocoding API

Permet de rechercher une ville et de récupérer ses coordonnées géographiques.

Documentation : https://open-meteo.com/en/docs/geocoding-api

### Open-Meteo Forecast API

Permet de récupérer les conditions météorologiques actuelles à partir des coordonnées géographiques.

Documentation : https://open-meteo.com/en/docs

Ces services sont utilisés sans clé API.

## 💾 Gestion des données

### Inventaire

Les données initiales sont chargées depuis :

```text
data/plants.json
```

Lors du premier chargement, les données sont enregistrées dans `localStorage`.

Lors des chargements suivants, l'application utilise les données sauvegardées afin de conserver les modifications effectuées par l'utilisateur.

### Préférences utilisateur

Les préférences suivantes sont conservées dans `sessionStorage` :

- Ville météo.
- Recherche de plantes.
- Catégorie sélectionnée.
- Critère de tri.

Ces préférences sont restaurées après actualisation de la page et restent disponibles pendant la session de navigation.

## 📱 Responsive Design

L'interface est conçue pour s'adapter à différentes tailles d'écran :

- Ordinateurs de bureau.
- Tablettes.
- Smartphones.

La mise en page et les composants s'adaptent à la largeur disponible afin de garantir une utilisation confortable.

## Board Jira

[FloraDesk | Jira](https://bahaeddinesteam.atlassian.net/jira/software/projects/FLORA/list?jql=project+%3D+%22FLORA%22+AND+type+%3D+%2710063%27+AND+statusCategory+%3D+Done&atlOrigin=eyJpIjoiNzhkZTczNzYwMTY5NGNlYzkxOGI1YTViMjhmOTNkN2UiLCJwIjoiaiJ9)

## Site en ligne

[FloraDesk](https://bahaeaether.github.io/FloraDesk-gestion-de-pepiniere-meteo-agricole/)
