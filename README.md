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
