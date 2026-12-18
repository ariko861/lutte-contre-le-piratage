# Luttons contre le piratage

Petits jeux pour apprendre au grand public comment fonctionne internet et comment repérer les arnaques en ligne. Site 100 % statique (Svelte 5 + Vite), le meilleur score est gardé dans le navigateur (`localStorage`).

## Développement

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # génère le site dans dist/
```

## Mise en ligne

Chaque push sur `main` construit, vérifie et publie le site sur le serveur (GitHub Actions, `.github/workflows/publier.yml`). Les pull requests sont seulement vérifiées. À la main : `DEPLOY_DEST=serveur:/chemin/ ./deploy.sh`. Aucun backend n'est nécessaire.

## Ajouter des questions

Les questions du module « Lire une URL » sont dans `src/data/url-questions.js` :

- `pick` : l'URL est découpée en morceaux ; ceux avec une clé `c` sont cliquables, `c: true` marque le vrai domaine ;
- `safe-or-trap` : un contexte, une URL et la réponse attendue (`safe` ou `trap`).

Celles du module « Repérer un e-mail suspect » sont dans `src/data/email-questions.js` (format décrit en tête du fichier) :

- `spot` : un e-mail dont certains morceaux sont des zones cliquables ; `zones` dit pour chacune si c'est un vrai indice ou un leurre, et pourquoi ;
- `verdict` : un e-mail entier et la réponse attendue (`phish` ou `legit`).

Celles du module « Comment fonctionne internet » sont dans `src/data/web-questions.js` :

- `order` : des étapes, écrites dans le bon ordre ; le jeu les mélange ;
- `choice` : une question à choix multiple, avec un contexte facultatif ; la bonne option a `ok: true`.

Celles du module « Centralisation » sont dans `src/data/central-questions.js` :

- `choice` : comme ci-dessus ;
- `sort` : des éléments à ranger dans des catégories (`bins`) ; chaque élément donne la sienne.

Celles du module « Tes données dans les bases de données » sont dans `src/data/bdd-questions.js` ; elles réutilisent `choice`, `sort` et `order`.

Celles du module « Mots de passe et double vérification » sont dans `src/data/mdp-questions.js` ; elles réutilisent `choice` et `sort`.

Celles du module « Le « gratuit » et tes données » sont dans `src/data/gratuit-questions.js` ; elles réutilisent `choice`, `sort` et `order`.

Celles du module « Et l'IA dans tout ça ? » sont dans `src/data/ia-questions.js` ; elles réutilisent les types `choice`, `sort` et `pick`.

Celles du module « L'IA, tes fichiers et tes e-mails » sont dans `src/data/donnees-questions.js` ; elles réutilisent les types `choice` et `sort`.

Celles du module « Mises à jour et antivirus » sont dans `src/data/appareil-questions.js` ; elles réutilisent `choice`, `sort` et `verdict`.

Celles du module « Windows, macOS, Linux, Android… » sont dans `src/data/os-questions.js` ; elles réutilisent `choice`, `order` et `sort`.

Celles du module « Les bases du code » sont dans `src/data/code-questions.js` ; elles réutilisent `choice` (avec un champ `code` facultatif pour afficher du pseudo-code) et `sort`.

Celles du module « Open source, failles et mises à jour » sont dans `src/data/libre-questions.js` ; elles réutilisent `choice`, `sort` et `order`.

Celles du module « Comment marche ce site ? » sont dans `src/data/site-questions.js` ; elles réutilisent `choice` et `sort`. Certains extraits de code viennent du vrai code du site (`src/lib/site/source.js`) : si on modifie ce code, vérifier que les réponses restent justes.

## Modules en test

Un module marqué `experimental: true` dans `src/App.svelte` n'apparaît sur l'accueil qu'avec le lien `?mode=experimental`. Sa leçon est importée avec `load: () => import(…)` plutôt qu'avec un `import` en tête de fichier : elle est alors construite dans un fichier à part, que les autres visiteurs ne téléchargent pas. Le module est caché, pas secret : ce fichier reste sur le serveur. Pour le publier, retirer la marque.

Certains modules n'ont pas de quiz noté : « Démocratie et numérique » (son jeu, sans bonne réponse, est dans la leçon : `src/lib/democratie/Moderation.svelte`), et « Les pionniers » et « Les figures du web libre » (section « Culture »).

Celles du module « Codes secrets, de César à HTTPS » sont dans `src/data/codes-questions.js` ; elles réutilisent `choice` (avec `code` pour le message chiffré), `order` et `sort`. Comme le module est en test, le quiz est chargé à part (`quiz: () => import(…)` dans `src/App.svelte`).

## Logo Hénallux

Le thème « Hénallux » (`?theme=henallux`) affiche le logo de l'école, `public/logo-henallux.png`. Ce logo est protégé : il n'est pas dans le dépôt (voir `.gitignore`). Pour l'afficher en développement, le placer dans `public/` ; en ligne, il est copié une fois à la main dans le dossier du site sur le serveur, et `deploy.sh` ne l'envoie ni ne l'efface.

## Licence

[MIT](LICENSE) : libre de réutiliser, modifier et redistribuer, en gardant la mention de licence.
