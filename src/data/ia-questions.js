// Questions du module « Et l'IA dans tout ça ? ».
//
// Réutilise les types des autres modules :
// "choice" (web-questions.js), "sort" (central-questions.js),
// "pick" et "safe-or-trap" (url-questions.js).

export const iaQuestions = [
  {
    type: 'choice',
    prompt: 'Quand une IA comme ChatGPT te répond, que fait-elle ?',
    options: [
      { t: 'Elle cherche la bonne réponse dans une encyclopédie vérifiée' },
      { t: 'Elle choisit, mot après mot, une suite probable d’après les textes qu’elle a lus', ok: true },
      { t: 'Une personne lit ta question et tape la réponse' },
    ],
    explanation:
      'Une IA est une machine à statistiques, construite à partir d’énormes quantités de textes. Elle produit ce qui est vraisemblable, ce qui est souvent juste… mais pas toujours.',
  },
  {
    type: 'choice',
    context: 'Tu reçois un e-mail de « Belfius » parfaitement écrit, sans la moindre faute, qui t’appelle par ton prénom.',
    prompt: 'Que peux-tu en conclure ?',
    options: [
      { t: 'Qu’il est authentique : les escrocs font toujours des fautes' },
      { t: 'Rien : il faut vérifier l’expéditeur et les liens comme d’habitude', ok: true },
      { t: 'Qu’il est forcément faux : les banques n’écrivent jamais ton prénom' },
    ],
    explanation:
      'Avec l’IA, un escroc écrit un français parfait en quelques secondes, et trouve ton prénom sur les réseaux sociaux. L’absence de fautes ne prouve plus rien : seuls le domaine de l’expéditeur et des liens disent qui écrit vraiment.',
  },
  {
    type: 'pick',
    parts: [
      { t: 'https://' },
      { t: 'belfius.be', c: false },
      { t: '.' },
      { t: 'espace-client.net', c: true },
      { t: '/connexion', c: false },
    ],
    explanation:
      'Même dans un e-mail impeccable écrit par une IA, ce lien mène à espace-client.net. L’IA rend le message crédible, mais elle ne peut pas offrir à l’escroc le domaine belfius.be : la règle d’or marche toujours.',
  },
  {
    type: 'choice',
    context: 'Le téléphone sonne. C’est la voix de ta fille, en larmes : elle a eu un accident et a besoin de 2 000 € tout de suite, par virement.',
    prompt: 'Que fais-tu ?',
    options: [
      { t: 'Tu fais le virement : c’est bien sa voix' },
      { t: 'Tu raccroches et tu la rappelles sur son numéro habituel', ok: true },
      { t: 'Tu lui demandes sa date de naissance pour vérifier' },
    ],
    explanation:
      'Quelques secondes d’enregistrement suffisent pour imiter une voix. Raccroche et rappelle sur un numéro que tu connais, ou demande le mot de passe familial. Sa date de naissance, elle, se trouve souvent en ligne.',
  },
  {
    type: 'choice',
    context: 'Sur un réseau social, une vidéo montre un présentateur télé connu qui recommande une plateforme d’investissement : « J’ai doublé mon argent en un mois. »',
    prompt: 'Qu’en penses-tu ?',
    options: [
      { t: 'C’est sûrement une vidéo truquée pour une arnaque', ok: true },
      { t: 'C’est fiable : on voit son visage et on entend sa voix' },
      { t: 'C’est fiable si la vidéo a beaucoup de « j’aime »' },
    ],
    explanation:
      'Ce sont des « deepfakes » : l’IA fabrique le visage et la voix. Les fausses publicités de placement avec des personnalités connues sont très répandues. Et un rendement « miracle » reste le signe d’une arnaque, avec ou sans IA.',
  },
  {
    type: 'sort',
    prompt: 'Pour chaque affirmation, est-ce que l’IA a changé les choses ?',
    bins: [
      { id: 'new', label: '🤖 Nouveau avec l’IA' },
      { id: 'same', label: '🧱 Toujours vrai' },
    ],
    items: [
      { t: 'Le domaine d’un lien dit à qui appartient le site', bin: 'same' },
      { t: 'Imiter la voix d’un proche au téléphone', bin: 'new' },
      { t: 'Ta banque ne te demande jamais ton code', bin: 'same' },
      { t: 'Des e-mails d’arnaque sans aucune faute, en masse', bin: 'new' },
      { t: 'Le cadenas ne prouve pas qu’un site est honnête', bin: 'same' },
      { t: 'Une fausse vidéo d’une personnalité connue', bin: 'new' },
    ],
    explanation:
      'L’IA change la qualité des arnaques (textes, voix, vidéos), pas le fonctionnement d’internet. Les règles de base restent tes meilleures alliées.',
  },
  {
    type: 'choice',
    context: 'Tu demandes à une IA le numéro du service client de ta banque. Elle t’en donne un, sans hésiter.',
    prompt: 'Que fais-tu ?',
    options: [
      { t: 'Tu appelles : l’IA a l’air sûre d’elle' },
      { t: 'Tu vérifies ce numéro sur le site officiel ou ta carte bancaire', ok: true },
    ],
    explanation:
      'Une IA produit du vraisemblable, pas forcément du vrai : elle peut inventer un numéro qui a l’air juste. Pour tout ce qui touche à ton argent, vérifie à la source.',
  },
  {
    type: 'choice',
    prompt: 'Tu veux qu’une IA en ligne t’aide à remplir un dossier. Que peux-tu lui confier sans crainte ?',
    options: [
      { t: 'Une photo de ta carte d’identité' },
      { t: 'Ton numéro de compte et ton code d’accès à la banque' },
      { t: 'Une question générale : « Comment remplir la case 3 ? »', ok: true },
    ],
    explanation:
      'Ce que tu tapes part sur les serveurs de l’entreprise qui fait tourner l’IA, comme pour toute appli en ligne. Pose tes questions, mais garde pour toi tes documents et tes codes.',
  },
]
