// Questions du module « Open source, failles et mises à jour ».
//
// type "choice" : voir web-questions.js.
// type "sort" : voir central-questions.js.
// type "order" : voir web-questions.js.

export const libreQuestions = [
  {
    type: 'choice',
    prompt: 'Le « code source » d’un logiciel, c’est…',
    options: [
      { t: 'Le mot de passe qui permet de l’installer' },
      { t: 'Les instructions écrites par ses programmeurs : sa recette', ok: true },
      { t: 'L’endroit d’où on l’a téléchargé' },
    ],
    explanation:
      'Le code source est le texte que les programmeurs écrivent, avec des variables, des conditions et des boucles. L’ordinateur l’exécute ; un humain peut le lire, s’il y a accès.',
  },
  {
    type: 'choice',
    prompt: 'Un logiciel open source, c’est un logiciel…',
    options: [
      { t: 'Dont le code est public : on peut le lire, le modifier et le partager selon sa licence', ok: true },
      { t: 'Fabriqué uniquement par des amateurs, donc peu fiable' },
      { t: 'Que n’importe qui peut utiliser sans aucune règle' },
    ],
    explanation:
      'La recette est publiée, et une licence fixe les règles du partage. Ces logiciels font tourner des banques, des hôpitaux et une grande partie d’internet : beaucoup sont faits par des développeurs payés par des entreprises.',
  },
  {
    type: 'sort',
    prompt: 'Range chaque logiciel : son code est-il ouvert ou fermé ?',
    bins: [
      { id: 'open', label: '🔓 Open source' },
      { id: 'closed', label: '🔒 Fermé' },
    ],
    items: [
      { t: 'Firefox', bin: 'open' },
      { t: 'Windows', bin: 'closed' },
      { t: 'VLC', bin: 'open' },
      { t: 'Microsoft Word', bin: 'closed' },
      { t: 'LibreOffice', bin: 'open' },
      { t: 'WhatsApp', bin: 'closed' },
      { t: 'Linux', bin: 'open' },
    ],
    explanation:
      'Firefox, VLC, LibreOffice et Linux publient leur code. Windows, Word et WhatsApp le gardent secret. Mais même un logiciel fermé contient presque toujours des briques open source.',
  },
  {
    type: 'choice',
    prompt: 'Qu’est-ce qu’une faille de sécurité ?',
    options: [
      { t: 'Une erreur dans un programme qui permet de faire ce qui ne devrait pas être possible', ok: true },
      { t: 'Un virus qu’on attrape en ouvrant une pièce jointe' },
      { t: 'Une panne de courant dans un centre de données' },
    ],
    explanation:
      'Une faille est une erreur de conception ou de code : un OU à la place d’un ET, une vérification oubliée… Un virus, lui, est un programme malveillant, qui se sert souvent d’une faille pour s’installer.',
  },
  {
    type: 'order',
    prompt: 'Remets dans l’ordre la vie typique d’une faille.',
    steps: [
      'Un chercheur découvre une erreur dans le code',
      'Il prévient discrètement les développeurs',
      'Les développeurs écrivent une correction',
      'La mise à jour est publiée et la faille annoncée',
      'Des pirates attaquent ceux qui n’ont pas mis à jour',
    ],
    explanation:
      'Le moment le plus dangereux, c’est juste après l’annonce : les pirates savent où chercher, et beaucoup de machines ne sont pas encore à jour. D’où l’intérêt des mises à jour automatiques.',
  },
  {
    type: 'choice',
    context: 'En octobre puis en novembre 2026, PHP a publié des corrections pour plusieurs failles critiques.',
    prompt: 'Pourquoi ces failles concernaient-elles autant de sites ?',
    options: [
      { t: 'Parce que PHP est une brique utilisée par une grande partie des sites web, dont WordPress', ok: true },
      { t: 'Parce que PHP est installé sur tous les téléphones' },
      { t: 'Parce que les pirates avaient volé le code secret de PHP' },
    ],
    explanation:
      'PHP tourne sur les serveurs, pas sur ton téléphone, et son code est public depuis toujours. Mais tous les sites qui reposent sur lui héritent de ses failles, jusqu’à ce que leur serveur soit mis à jour.',
  },
  {
    type: 'choice',
    prompt: 'Le code d’un logiciel open source est public. Est-il pour autant plus dangereux ?',
    options: [
      { t: 'Oui : les pirates n’ont qu’à lire le code pour tout pirater' },
      { t: 'Non : un logiciel open source n’a jamais de faille' },
      { t: 'Pas forcément : tout le monde peut y chercher les failles, pour les corriger ou pour les exploiter', ok: true },
    ],
    explanation:
      'C’est une question débattue. Un code public peut être vérifié par beaucoup de monde, mais personne ne garantit que quelqu’un le fait vraiment. Et les logiciels fermés ont aussi leurs failles, simplement moins visibles.',
  },
  {
    type: 'choice',
    context: 'Ton téléphone affiche : « Mise à jour de sécurité disponible ».',
    prompt: 'Que fais-tu ?',
    options: [
      { t: 'Tu l’installes dès que possible, et tu redémarres si on te le demande', ok: true },
      { t: 'Tu attends quelques mois pour voir si elle pose problème' },
      { t: 'Tu l’ignores : ton téléphone fonctionne très bien' },
    ],
    explanation:
      'Une mise à jour de sécurité referme des failles déjà connues, parfois déjà exploitées. Plus tu attends, plus tu restes longtemps exposé·e. Le redémarrage sert à appliquer vraiment la correction.',
  },
  {
    type: 'choice',
    context: 'Sur un site, une fenêtre clignote : « Ton navigateur est obsolète ! Télécharge la mise à jour ici. »',
    prompt: 'Qu’en penses-tu ?',
    options: [
      { t: 'C’est gentil de prévenir : je clique' },
      { t: 'C’est un piège : les vraies mises à jour passent par les réglages ou la boutique d’applis', ok: true },
      { t: 'C’est fiable si le site a un cadenas' },
    ],
    explanation:
      'Les escrocs se servent de la peur des failles pour faire installer… un logiciel malveillant. Ton navigateur se met à jour tout seul, ou depuis ses propres réglages, jamais depuis une fenêtre sur un site.',
  },
  {
    type: 'choice',
    context: 'Ton ancien téléphone ne reçoit plus de mises à jour depuis trois ans, mais il marche encore très bien.',
    prompt: 'Que faut-il savoir ?',
    options: [
      { t: 'Rien : s’il marche, il est sûr' },
      { t: 'Les failles découvertes depuis n’y seront jamais corrigées : évite d’y faire tes opérations sensibles', ok: true },
      { t: 'Il faut le jeter immédiatement, il est forcément piraté' },
    ],
    explanation:
      'Il n’est pas forcément piraté, mais chaque nouvelle faille reste ouverte pour toujours. Pour la banque ou les achats en ligne, préfère un appareil encore mis à jour.',
  },
]
