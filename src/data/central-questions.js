// Questions du module « Centralisation ».
//
// type "choice" : voir web-questions.js.
// type "sort" : `bins` liste les catégories ({ id, label }) ; chaque élément de `items`
// donne son texte `t` et l'id de sa catégorie `bin`.

const BINS = [
  { id: 'one', label: '🏢 Une seule entreprise' },
  { id: 'many', label: '🔗 Plusieurs fournisseurs' },
]

export const centralQuestions = [
  {
    type: 'choice',
    context: 'Camille a une adresse Gmail. Ali a une adresse chez Proton.',
    prompt: 'Peuvent-ils s’envoyer des e-mails ?',
    options: [
      { t: 'Non, il faut que les deux soient chez le même fournisseur' },
      { t: 'Oui, tous les fournisseurs d’e-mail suivent les mêmes règles communes', ok: true },
      { t: 'Oui, mais seulement en payant un abonnement' },
    ],
    explanation:
      'L’e-mail repose sur un standard ouvert : des règles publiques que tous les fournisseurs suivent. Chacun choisit le sien, et tout le monde peut s’écrire, comme on peut téléphoner d’un opérateur à l’autre.',
  },
  {
    type: 'choice',
    context: 'Tu décides de quitter WhatsApp pour une autre messagerie. Tes proches, eux, restent sur WhatsApp.',
    prompt: 'Que se passe-t-il ?',
    options: [
      { t: 'Rien : tes messages leur arrivent quand même' },
      { t: 'Tu ne peux plus leur écrire depuis ta nouvelle appli', ok: true },
      { t: 'WhatsApp transfère automatiquement tes contacts' },
    ],
    explanation:
      'WhatsApp ne parle qu’à WhatsApp. Pour garder le contact, il faudrait que tes proches partent avec toi. C’est ce qui rend ces services si difficiles à quitter, et ce qui crée un monopole.',
  },
  {
    type: 'sort',
    prompt: 'Pour chaque service, faut-il passer par une seule entreprise, ou peut-on choisir parmi plusieurs fournisseurs qui se parlent ?',
    bins: BINS,
    items: [
      { t: 'E-mail', bin: 'many' },
      { t: 'WhatsApp', bin: 'one' },
      { t: 'Téléphone et SMS', bin: 'many' },
      { t: 'Instagram', bin: 'one' },
      { t: 'Messenger', bin: 'one' },
      { t: 'Mastodon', bin: 'many' },
    ],
    explanation:
      'L’e-mail, le téléphone et Mastodon (un réseau social) relient des fournisseurs différents. WhatsApp, Instagram et Messenger appartiennent tous les trois à Meta, et chacun ne parle qu’à lui-même.',
  },
  {
    type: 'choice',
    context: 'Le 4 octobre 2021, WhatsApp, Facebook, Instagram et Messenger sont tombés en panne en même temps, pendant environ six heures, dans le monde entier.',
    prompt: 'Pourquoi tous en même temps ?',
    options: [
      { t: 'Internet entier était en panne ce jour-là' },
      { t: 'Ils appartiennent à la même entreprise et dépendent des mêmes serveurs', ok: true },
      { t: 'Une cyberattaque a visé tous les réseaux sociaux du monde' },
    ],
    explanation:
      'Une erreur de configuration chez Meta a coupé ses propres serveurs du reste d’internet. Le reste du web fonctionnait, mais des milliards de personnes ne pouvaient plus écrire à leurs proches. Tout centraliser, c’est mettre tous ses œufs dans le même panier.',
  },
  {
    type: 'choice',
    context: 'La messagerie qu’utilisent tous tes proches change ses conditions d’utilisation. Tu n’es pas d’accord.',
    prompt: 'Que peux-tu faire ?',
    options: [
      { t: 'Demander une version avec les anciennes conditions' },
      { t: 'Accepter, ou partir et perdre le contact avec ceux qui restent', ok: true },
      { t: 'Porter plainte : une entreprise n’a pas le droit de changer ses conditions' },
    ],
    explanation:
      'Une seule entreprise fixe les règles, et tu n’as pas ton mot à dire. Avec l’e-mail, si un fournisseur change ses règles, tu en choisis un autre sans perdre personne.',
  },
  {
    type: 'choice',
    context: 'WhatsApp appartient à Meta, une entreprise américaine.',
    prompt: 'Qu’est-ce que ça implique pour les Européens qui l’utilisent ?',
    options: [
      { t: 'Rien : internet n’a pas de frontières' },
      { t: 'Meta obéit à la loi américaine, qui peut l’obliger à livrer des données, même d’Européens', ok: true },
      { t: 'Leurs messages sont gérés par l’Union européenne' },
    ],
    explanation:
      'C’est la question de la souveraineté : les règles qui s’appliquent à tes communications sont celles du pays de l’entreprise. Une loi américaine, le Cloud Act, permet par exemple aux autorités américaines d’exiger des données, même stockées en Europe.',
  },
  {
    type: 'choice',
    prompt: 'Les messages WhatsApp sont chiffrés de bout en bout. Meta ne sait donc rien de toi ?',
    options: [
      { t: 'Exact : le chiffrement cache tout' },
      { t: 'Faux : Meta ne lit pas tes messages, mais sait avec qui tu parles, quand et combien de fois', ok: true },
      { t: 'Faux : Meta lit tous tes messages' },
    ],
    explanation:
      'Le chiffrement protège le contenu. Mais pour livrer les messages, le serveur doit savoir qui écrit à qui, et quand. Avec plus de deux milliards d’utilisateurs, ces informations disent énormément de choses.',
  },
]
