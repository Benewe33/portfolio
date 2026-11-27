# Portfolio — Eboun Benjamin EWEDJE

Portfolio personnel de Eboun Benjamin EWEDJE : Founder, Researcher & Innovator.
Fondateur et CEO de Bénin Digital Hub.

Site statique (un seul `index.html` + dossier `img/`), sans dépendance ni étape de build.
Bilingue FR/EN, mode sombre et clair.

## Structure

```
index.html   page unique (styles et scripts inclus)
img/         photos, logos et visuels des projets
```

## Lancer en local

Ouvrir `index.html` dans un navigateur, ou depuis le dossier :

```
python3 -m http.server 8000
```

puis http://localhost:8000

## Déploiement

- **Vercel** : importer le dépôt, framework « Other », aucun réglage de build ni de dossier de sortie.
- **GitHub Pages** : Settings → Pages → branche `main`, dossier `/ (root)`.

## Remplacer le CV

Le bouton « CV » affiche pour l'instant un message de maquette. Pour le brancher, ajouter le PDF dans le dépôt
(par exemple `cv/Eboun-Benjamin-EWEDJE-CV.pdf`) puis remplacer le message par un lien `<a href="cv/..." download>`.

© 2026 Eboun Benjamin EWEDJE

## Sécurité

- `vercel.json` : en-têtes de sécurité (CSP stricte sans script inline, HSTS, anti-clickjacking, nosniff, politique de référent et de permissions).
- Le script du site est dans `assets/app.js` (généré à partir de la version de travail). Ne pas remettre de `<script>` inline dans `index.html` : la CSP le bloquerait.
- Site 100 % statique : pas de formulaire, pas de base de données, pas de clé ni de mot de passe dans le dépôt.
- `/.well-known/security.txt` : contact pour signaler une faille.
- Images sans métadonnées EXIF (aucune position GPS).
