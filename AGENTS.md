# Consignes pour les agents

## Le but du site

Aider le grand public à **comprendre comment fonctionnent ses outils numériques** : internet, les adresses web, l'e-mail, les serveurs, les messageries, l'IA… Repérer les arnaques en est une application, pas la seule raison d'être.

Une leçon peut donc dépasser le cadre de l'arnaque quand c'est utile pour comprendre (comment une IA construit une réponse, pourquoi une messagerie centralisée pose problème…). Ce qui compte : qu'après la leçon, la personne se fasse une idée juste de ce qui se passe derrière l'écran, et sache quoi en faire.

## Le public

- Grand public, sans connaissance technique. Écrire en français, au tutoiement, simplement.
- Pas de jargon sans explication. Si un mot technique est utile (DNS, sous-domaine, deepfake), l'expliquer en une phrase, avec une comparaison de la vie courante.
- Des exemples concrets et proches du public belge (bpost, banques belges, Safeonweb).
- Rester juste et nuancé : ne pas exagérer un risque ni une certitude. Quand une question est débattue (« l'IA comprend-elle ? »), le dire.

## Les leçons

- **Une idée par écran.** Chaque leçon passe par `src/lib/Steps.svelte` : des étapes courtes, une barre de progression, Précédent / Suivant. Si une étape devient un pavé, la couper en deux.
- Un schéma interactif vaut mieux qu'un paragraphe quand il montre le mécanisme (le découpage d'une URL, la prédiction du mot suivant…).
- Finir par ce qu'il faut retenir ou faire.

## Les quiz

- Réutiliser les types existants (`choice`, `sort`, `pick`, `safe-or-trap`, `order`, `spot`, `verdict`) avant d'en créer un nouveau. Leur format est décrit en tête de chaque fichier de `src/data/`.
- Chaque question a une explication qui apprend quelque chose, même quand on a bien répondu.

## Technique

- Svelte 5 + Vite, site 100 % statique, sans backend.
- Un module = une entrée dans une des sections de `src/App.svelte`, une leçon dans `src/lib/<module>/Lesson.svelte`, ses questions dans `src/data/<module>-questions.js`.
- Couleurs neutres (variables de `src/app.css`), clair et sombre. Pas de charte graphique d'institution, sauf le thème « Hénallux », qu'un lien impose avec `?theme=henallux`.
- Plusieurs thèmes (`src/themes.js`, `[data-theme]` dans `src/app.css`) : dans les composants, utiliser les variables (`--radius`, `--radius-sm`, `--font-title`…) plutôt que des valeurs fixes.
- Typographie française : apostrophe ’, guillemets « » avec espaces.
- Accessible au clavier et au lecteur d'écran, lisible sur téléphone.
- Chaque push sur `main` publie le site (voir `README.md`) : ne pas pousser sans accord.
