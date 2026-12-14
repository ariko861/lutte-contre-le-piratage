// Questions du module « Codes secrets, de César à HTTPS ».
//
// type "choice" : voir web-questions.js ; `code` (facultatif) affiche le message chiffré.
// type "sort" : voir central-questions.js.
// type "order" : voir web-questions.js.

export const codesQuestions = [
  {
    type: 'choice',
    prompt: 'Ce mot a été chiffré avec le code de César : chaque lettre est avancée de 3 rangs. Que dit-il ?',
    code: 'FDIH',
    options: [
      { t: 'CAFE', ok: true },
      { t: 'IGLK' },
      { t: 'GAFE' },
    ],
    explanation:
      'Pour déchiffrer, on recule chaque lettre de 3 rangs : F → C, D → A, I → F, H → E. Avec un seul décalage pour tout le message et seulement 25 possibilités, le code de César se casse en quelques minutes.',
  },
  {
    type: 'choice',
    context: 'Tu as intercepté un long message en français. Chaque lettre a été remplacée par une autre, toujours la même. Dans le message chiffré, la lettre la plus fréquente est le Q.',
    prompt: 'Quelle lettre le Q cache-t-il probablement ?',
    options: [
      { t: 'Le E', ok: true },
      { t: 'Le Q lui-même' },
      { t: 'Impossible à deviner sans la clé' },
    ],
    explanation:
      'En français, le E est de loin la lettre la plus fréquente. C’est l’analyse de fréquence, décrite par le savant Al-Kindi au IXᵉ siècle : elle casse tous les codes où une lettre est toujours remplacée par la même.',
  },
  {
    type: 'choice',
    prompt: 'Pourquoi compter les lettres ne suffisait-il pas pour casser Enigma ?',
    options: [
      { t: 'Parce que ses rotors tournaient : une même lettre n’était pas chiffrée deux fois de la même façon', ok: true },
      { t: 'Parce que les messages étaient écrits en allemand' },
      { t: 'Parce que la machine utilisait des chiffres au lieu de lettres' },
    ],
    explanation:
      'Un rotor avançait d’un cran à chaque touche frappée : « AAAA » pouvait donner quatre lettres différentes. Les fréquences étaient brouillées, et il fallait d’autres méthodes pour la casser.',
  },
  {
    type: 'choice',
    prompt: 'Qui a réussi le premier à percer les secrets d’Enigma ?',
    options: [
      { t: 'Des mathématiciens polonais, dès la fin de 1932', ok: true },
      { t: 'Alan Turing, seul, en 1943' },
      { t: 'Les services secrets américains, après la guerre' },
    ],
    explanation:
      'Marian Rejewski a reconstitué le câblage de la machine, puis, avec Jerzy Różycki et Henryk Zygalski, a lu les messages allemands pendant des années. En juillet 1939, ils ont tout transmis aux Français et aux Britanniques. À Bletchley Park, Alan Turing et des milliers d’autres personnes ont pris le relais.',
  },
  {
    type: 'choice',
    prompt: 'Quel a été le grand point faible d’Enigma ?',
    options: [
      { t: 'Les habitudes des opérateurs, par exemple des messages qui commençaient toujours de la même façon', ok: true },
      { t: 'Une panne qui affichait le message en clair' },
      { t: 'Le mode d’emploi, publié par erreur dans les journaux' },
    ],
    explanation:
      'Un bulletin météo envoyé chaque matin selon le même modèle donnait un point de départ pour retrouver les réglages. Comme aujourd’hui : la faille est souvent humaine, pas mathématique.',
  },
  {
    type: 'choice',
    prompt: 'Avant 1976, quel était le grand problème de tous les codes secrets ?',
    options: [
      { t: 'L’envoyeur et le destinataire devaient d’abord se transmettre la clé, sans qu’elle soit interceptée', ok: true },
      { t: 'Les ordinateurs n’étaient pas assez rapides pour chiffrer' },
      { t: 'On ne savait chiffrer que les lettres, pas les chiffres' },
    ],
    explanation:
      'Pour chiffrer et déchiffrer, il fallait la même clé des deux côtés. Sur internet, tu parles à des sites que tu n’as jamais rencontrés, à travers des réseaux que d’autres peuvent écouter. La clé publique a résolu ce problème.',
  },
  {
    type: 'order',
    prompt: 'Tu te connectes au site de ta banque. Remets dans l’ordre l’échange du code secret, version « cadenas » (le principe de la clé publique).',
    steps: [
      'La banque envoie à ton navigateur un cadenas ouvert, et garde la seule clé',
      'Ton navigateur choisit un code secret et le met dans une boîte',
      'Il ferme la boîte avec le cadenas de la banque',
      'La boîte fermée voyage jusqu’à la banque',
      'La banque l’ouvre avec sa clé : vous partagez maintenant le même code secret',
    ],
    explanation:
      'Un espion voit passer un cadenas ouvert, puis une boîte fermée. Il ne peut rien en faire : la clé n’a jamais voyagé. C’est l’idée de la clé publique (1976).',
  },
  {
    type: 'choice',
    context: 'Tu reçois un SMS qui t’envoie sur une page « bpost » pour payer des frais de livraison. L’adresse commence bien par https://, et ton navigateur indique une connexion sécurisée.',
    prompt: 'Que te garantit ce https:// ?',
    options: [
      { t: 'Que la conversation avec le site dont l’adresse est affichée est chiffrée, rien de plus', ok: true },
      { t: 'Que le site appartient vraiment à bpost' },
      { t: 'Que le site a été vérifié par la police' },
    ],
    explanation:
      'https:// veut dire « personne ne peut lire la conversation, et tu parles bien au site de cette adresse ». Mais si l’adresse est bpost-frais.com au lieu de bpost.be, tu parles… au site de l’escroc. Il obtient son https:// en quelques minutes : c’est pour ça que Chrome n’affiche plus de cadenas depuis 2023. Ce qui compte, c’est l’adresse : lis le vrai nom de domaine.',
  },
  {
    type: 'choice',
    prompt: 'Et si un espion envoyait son propre cadenas, en se faisant passer pour ta banque ?',
    options: [
      { t: 'Le site doit présenter un certificat, signé par une autorité reconnue, que ton navigateur vérifie', ok: true },
      { t: 'Rien ne l’empêche : c’est la faiblesse de HTTPS' },
      { t: 'La banque t’appelle pour confirmer' },
    ],
    explanation:
      'Le certificat est une sorte de carte d’identité du site. Ton navigateur vérifie qu’il est bien signé et qu’il correspond à l’adresse visitée : un espion ne peut donc pas se faire passer pour bpost.be. Mais il prouve seulement « je suis bien cette adresse », pas « je suis honnête » : c’est la question précédente. S’il y a un problème, le navigateur affiche un grand avertissement : ne passe pas outre.',
  },
  {
    type: 'sort',
    prompt: 'Par défaut, l’entreprise qui transporte ces messages peut-elle techniquement les lire ?',
    bins: [
      { id: 'open', label: '🔓 L’entreprise peut les lire' },
      { id: 'e2e', label: '🔐 Chiffrés de bout en bout' },
    ],
    items: [
      { t: 'Un message WhatsApp', bin: 'e2e' },
      { t: 'Un message Signal', bin: 'e2e' },
      { t: 'Un SMS', bin: 'open' },
      { t: 'Un e-mail Gmail', bin: 'open' },
      { t: 'Une discussion Telegram ordinaire', bin: 'open' },
    ],
    explanation:
      'Avec le chiffrement de bout en bout, les clés restent sur les téléphones : même l’entreprise ne peut pas lire. Les SMS et la plupart des e-mails passent en clair chez l’opérateur ou le fournisseur. Sur Telegram, seules les « discussions secrètes » sont chiffrées de bout en bout, pas les discussions ordinaires.',
  },
  {
    type: 'choice',
    context: 'Un gouvernement propose que les messageries chiffrées gardent une « porte dérobée », réservée à la police, pour lire les messages des criminels.',
    prompt: 'Que répondent la plupart des spécialistes de la sécurité ?',
    options: [
      { t: 'Qu’une faille voulue finit par être trouvée et utilisée par d’autres', ok: true },
      { t: 'Que c’est facile à faire sans risque' },
      { t: 'Que le chiffrement ne protège de toute façon rien' },
    ],
    explanation:
      'Une clé cachée pour la police reste une clé : des pirates ou d’autres États peuvent la voler ou la trouver. En face, la police rappelle que le chiffrement complique certaines enquêtes. Le débat reste ouvert, en Europe aussi.',
  },
]
