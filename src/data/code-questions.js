// Questions du module « Les bases du code ».
//
// type "choice" : voir web-questions.js ; `code` (facultatif) affiche un bloc de pseudo-code
// entre le contexte et la question.
// type "sort" : voir central-questions.js.

export const codeQuestions = [
  {
    type: 'choice',
    code: 'âge ← 15\nSI âge ≥ 18 ALORS\n    afficher "Bienvenue"\nSINON\n    afficher "Accès refusé"\nFIN SI',
    prompt: 'Qu’affiche ce programme ?',
    options: [
      { t: '« Bienvenue »' },
      { t: '« Accès refusé »', ok: true },
      { t: 'Les deux, l’un après l’autre' },
      { t: 'Rien du tout' },
    ],
    explanation:
      '15 n’est pas plus grand ou égal à 18 : la condition est fausse, donc seule la branche SINON s’exécute. Un SI exécute toujours une seule de ses deux branches.',
  },
  {
    type: 'choice',
    code: 'solde ← 100\nsolde ← solde - 30\nsolde ← solde + 50\nafficher solde',
    prompt: 'Quel nombre s’affiche ?',
    options: [{ t: '100' }, { t: '70' }, { t: '120', ok: true }, { t: '180' }],
    explanation:
      'Les lignes s’exécutent dans l’ordre : solde vaut 100, puis 70, puis 120. Chaque flèche remplace l’ancienne valeur de la variable par la nouvelle.',
  },
  {
    type: 'sort',
    prompt: 'Pour chaque tâche, de quoi le programme a-t-il surtout besoin ?',
    bins: [
      { id: 'if', label: '🔀 Une condition (SI)' },
      { id: 'loop', label: '🔁 Une boucle' },
    ],
    items: [
      { t: 'Livraison gratuite si le panier dépasse 50 €', bin: 'if' },
      { t: 'Envoyer un rappel à chaque client de la liste', bin: 'loop' },
      { t: 'Afficher « trop court » si le mot de passe a moins de 8 caractères', bin: 'if' },
      { t: 'Vérifier une à une les 200 photos d’un album', bin: 'loop' },
      { t: 'Refuser l’accès à quelqu’un qui n’est pas connecté', bin: 'if' },
      { t: 'Faire sonner le réveil toutes les 5 minutes jusqu’à ce qu’on l’arrête', bin: 'loop' },
    ],
    explanation:
      'Une condition choisit entre deux chemins, une seule fois. Une boucle répète la même chose : pour chaque élément d’une liste, ou tant qu’une condition reste vraie. Souvent, un programme combine les deux.',
  },
  {
    type: 'choice',
    context: 'Le programme d’une billetterie de musée :',
    code: 'SI âge < 12 OU âge ≥ 65 ALORS\n    tarif réduit\nSINON\n    plein tarif\nFIN SI',
    prompt: 'Ta grand-mère a 70 ans. Quel tarif paie-t-elle ?',
    options: [
      { t: 'Le tarif réduit', ok: true },
      { t: 'Le plein tarif : elle n’a pas moins de 12 ans' },
      { t: 'Aucun : le programme ne sait pas quoi faire' },
    ],
    explanation:
      'Avec OU, il suffit qu’une des conditions soit vraie. « 70 < 12 » est faux, mais « 70 ≥ 65 » est vrai : la condition entière est donc vraie.',
  },
  {
    type: 'choice',
    context: 'Un programmeur voulait exiger le mot de passe et le code reçu par SMS. Il a écrit :',
    code: 'SI mot de passe correct\n   OU code SMS correct ALORS\n    ouvrir le compte\nFIN SI',
    prompt: 'Que se passe-t-il ?',
    options: [
      { t: 'Tout va bien : le compte est protégé deux fois' },
      { t: 'Un pirate qui connaît seulement le mot de passe peut entrer', ok: true },
      { t: 'Plus personne ne peut entrer' },
    ],
    explanation:
      'Avec OU, une seule condition vraie suffit : il fallait écrire ET. Le vrai client ne remarque rien, puisqu’il a les deux. C’est typiquement comme ça qu’une faille passe inaperçue… jusqu’à ce qu’un pirate la trouve.',
  },
  {
    type: 'choice',
    code: 'SI NON connecté ALORS\n    afficher la page de connexion\nFIN SI',
    prompt: 'Tu es déjà connecté·e. Que se passe-t-il ?',
    options: [
      { t: 'La page de connexion s’affiche' },
      { t: 'Rien : la page de connexion ne s’affiche pas', ok: true },
      { t: 'Le programme te déconnecte' },
    ],
    explanation:
      'Tu es connecté·e, donc « connecté » est vrai, et « NON connecté » est faux. Le programme n’entre pas dans le SI.',
  },
  {
    type: 'choice',
    code: 'compteur ← 0\nRÉPÉTER 4 FOIS\n    compteur ← compteur + 1\nFIN RÉPÉTER\nafficher compteur',
    prompt: 'Quel nombre s’affiche ?',
    options: [{ t: '0' }, { t: '1' }, { t: '4', ok: true }, { t: '5' }],
    explanation:
      'À chaque tour, le compteur augmente de 1 : 1, 2, 3, 4. Après le quatrième tour, la boucle s’arrête et le programme passe à la ligne suivante.',
  },
  {
    type: 'choice',
    context: 'Le programme de connexion d’un site :',
    code: 'TANT QUE mot de passe faux\n    redemander le mot de passe\nFIN TANT QUE\nouvrir le compte',
    prompt: 'Pourquoi un pirate aimerait-il tomber sur ce programme ?',
    options: [
      { t: 'Il peut essayer autant de mots de passe qu’il veut', ok: true },
      { t: 'Il affiche le mot de passe à l’écran' },
      { t: 'Il ouvre le compte sans mot de passe' },
    ],
    explanation:
      'Rien ne limite le nombre d’essais : un programme pirate peut tester des milliers de mots de passe à la suite jusqu’à trouver le bon. Les sites sérieux comptent les erreurs et bloquent ou ralentissent après quelques essais.',
  },
  {
    type: 'choice',
    prompt: 'Python, JavaScript, PHP… Qu’ont ces langages en commun ?',
    options: [
      { t: 'Rien : chacun fonctionne d’une façon totalement différente' },
      { t: 'Les mêmes briques (variables, conditions, boucles), écrites avec d’autres mots', ok: true },
      { t: 'Ils ne servent qu’à faire des sites web' },
    ],
    explanation:
      'if en Python, if en JavaScript, if en PHP : la ponctuation change, la logique reste. Et chacun a ses usages : l’IA pour Python, les pages web pour JavaScript, beaucoup de sites pour PHP.',
  },
  {
    type: 'choice',
    prompt: 'Un programme contient une erreur de logique. Que fait l’ordinateur ?',
    options: [
      { t: 'Il la corrige tout seul : il comprend ce que voulait le programmeur' },
      { t: 'Il l’exécute à la lettre, sans rien remarquer', ok: true },
      { t: 'Il refuse de démarrer le programme' },
    ],
    explanation:
      'L’ordinateur ne devine pas les intentions. Une faute d’écriture peut l’empêcher de démarrer, mais une erreur de logique passe inaperçue, parfois pendant des années. Les mises à jour de sécurité servent à corriger ces erreurs une fois découvertes.',
  },
]
