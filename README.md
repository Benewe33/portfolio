# Portfolio — Eboun Benjamin EWEDJE

Portfolio personnel de Eboun Benjamin EWEDJE : Founder, Researcher & Innovator.
Fondateur et CEO de Bénin Digital Hub.

Site statique, sans dépendance ni étape de build. Bilingue FR/EN, mode sombre et clair.

## Structure

```
index.html                    page unique (styles inclus)
assets/app.js                 script du site
img/                          photos, logos et visuels des projets
CV_EWEDJE_Eboun_Benjamin.pdf  CV téléchargeable (boutons « CV »)
vercel.json                   en-têtes de sécurité
.well-known/security.txt      contact sécurité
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

Remplacer le fichier `CV_EWEDJE_Eboun_Benjamin.pdf` par la nouvelle version (même nom), puis pousser sur `main`.

## Sécurité

- `vercel.json` : en-têtes de sécurité (CSP stricte sans script inline, HSTS, anti-clickjacking, nosniff, politique de référent et de permissions).
- Le script du site est dans `assets/app.js` (généré à partir de la version de travail). Ne pas remettre de `<script>` inline dans `index.html` : la CSP le bloquerait.
- Site 100 % statique : pas de formulaire, pas de base de données, pas de clé ni de mot de passe dans le dépôt.
- `/.well-known/security.txt` : contact pour signaler une faille.
- Images sans métadonnées EXIF (aucune position GPS).
