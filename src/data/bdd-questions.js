// Questions du module « Tes données dans les bases de données ».
//
// type "choice" : voir web-questions.js (avec `code` facultatif).
// type "sort" : voir central-questions.js.
// type "order" : voir web-questions.js.

export const bddQuestions = [
  {
    type: 'choice',
    prompt: 'Tu crées un compte sur une boutique en ligne. Où sont rangées tes informations ?',
    options: [
      { t: 'Dans ton téléphone ou ton ordinateur' },
      { t: 'Dans la base de données de la boutique, sur son serveur', ok: true },
      { t: 'Nulle part : elles servent juste au moment de la commande' },
    ],
    explanation:
      'Le formulaire envoie tes informations au serveur de la boutique, qui les range dans sa base de données. C’est pour ça que tu retrouves ton compte depuis n’importe quel appareil.',
  },
  {
    type: 'choice',
    context: 'Une base de données contient la table « clients » vue dans la leçon.',
    code: "SELECT prenom FROM clients\nWHERE ville = 'Arlon'",
    prompt: 'Que demande cette requête ?',
    options: [
      { t: 'Les prénoms des clients qui habitent Arlon', ok: true },
      { t: 'De supprimer les clients d’Arlon' },
      { t: 'Toutes les informations de tous les clients' },
    ],
    explanation:
      'SELECT veut dire « choisis » : ici, la colonne prenom. FROM « dans » : la table clients. WHERE « où » : seulement les lignes où la ville vaut Arlon. Une requête SELECT lit la base, elle ne la modifie pas.',
  },
  {
    type: 'sort',
    prompt: 'Une boutique en ligne a-t-elle besoin de ces informations pour te livrer un colis ?',
    bins: [
      { id: 'yes', label: '📦 Nécessaire' },
      { id: 'no', label: '🚫 Pas nécessaire' },
    ],
    items: [
      { t: 'Ton adresse de livraison', bin: 'yes' },
      { t: 'Ton adresse e-mail, pour suivre la commande', bin: 'yes' },
      { t: 'Ta date de naissance', bin: 'no' },
      { t: 'Ta situation familiale', bin: 'no' },
      { t: 'Ton numéro de registre national', bin: 'no' },
      { t: 'Le moyen de paiement', bin: 'yes' },
    ],
    explanation:
      'Le RGPD impose de ne demander que le nécessaire. Une date de naissance peut se justifier pour vendre de l’alcool, par exemple, mais pas pour un colis ordinaire. Et une donnée que tu ne donnes pas ne peut pas fuir.',
  },
  {
    type: 'choice',
    prompt: 'Qu’est-ce qu’une fuite de données ?',
    options: [
      { t: 'Un pirate qui copie tout ou partie de la base de données d’une entreprise', ok: true },
      { t: 'Un e-mail envoyé par erreur à la mauvaise personne, et rien d’autre' },
      { t: 'Une panne de serveur qui efface les données' },
    ],
    explanation:
      'Dans une fuite, les données ne disparaissent pas : elles sont copiées, puis utilisées, revendues ou publiées. Une erreur humaine (un fichier envoyé à la mauvaise personne) peut aussi en être une.',
  },
  {
    type: 'choice',
    context:
      'Tu reçois un e-mail de « ta » boutique préférée. Il connaît ton nom, ton adresse et ta dernière commande, et te demande de confirmer ta carte bancaire.',
    prompt: 'Est-ce une garantie que l’e-mail vient vraiment de la boutique ?',
    options: [
      { t: 'Oui : un pirate ne pourrait pas connaître ces détails' },
      { t: 'Non : ces détails ont pu fuiter de la base de données de la boutique', ok: true },
    ],
    explanation:
      'Les pirates utilisent les données volées pour rendre leurs arnaques crédibles. Connaître ton nom ou ta commande ne prouve rien. Va sur le site par toi-même, sans cliquer sur le lien.',
  },
  {
    type: 'order',
    prompt: 'Comment une fuite sur un petit site peut-elle te faire perdre tes autres comptes ? Remets les étapes dans l’ordre.',
    steps: [
      'Tu crées un compte sur une boutique en ligne, avec le même mot de passe que ta messagerie',
      'La boutique se fait voler sa base de données, avec ton e-mail et ton mot de passe',
      'Le pirate essaie ce mot de passe sur ta messagerie : il entre',
      'Sur Facebook, il clique « Mot de passe oublié ? »',
      'Le lien pour changer de mot de passe arrive dans ta messagerie : il prend ton compte Facebook',
    ],
    explanation:
      'Chaque étape n’est possible que grâce à la précédente. Il suffit d’en casser une pour arrêter la chaîne : un mot de passe différent par site bloque l’étape 3, et la double vérification sur ta messagerie aussi.',
  },
  {
    type: 'choice',
    context: 'Un site affiche une bannière avec un gros bouton « Tout accepter ». Pour refuser, il faut cliquer sur « Paramétrer », puis décocher dix cases une par une.',
    prompt: 'Qu’en penses-tu ?',
    options: [
      { t: 'C’est normal : le site a le droit de préférer que tu acceptes' },
      { t: 'Ce n’est pas conforme : refuser doit être aussi simple qu’accepter', ok: true },
      { t: 'C’est obligatoire : la loi impose de détailler chaque cookie avant de refuser' },
    ],
    explanation:
      'Ton accord doit être un vrai choix : un bouton « Tout refuser » aussi visible que « Tout accepter », et aucune case cochée d’avance. Les cookies nécessaires au site (connexion, panier) restent, eux, sans ton accord.',
  },
  {
    type: 'choice',
    prompt: 'Tu veux savoir quelles données une entreprise garde sur toi. Que peux-tu faire ?',
    options: [
      { t: 'Rien : ce sont ses données, elle n’a pas à te les montrer' },
      { t: 'Lui demander, gratuitement : le RGPD l’oblige à te répondre', ok: true },
      { t: 'Passer par un avocat et payer des frais' },
    ],
    explanation:
      'C’est le droit d’accès : un simple e-mail suffit, et l’entreprise a un mois pour te répondre, avec une copie de tes données.',
  },
  {
    type: 'sort',
    prompt: 'Le RGPD te permet-il de le demander ?',
    bins: [
      { id: 'yes', label: '✅ Oui' },
      { id: 'no', label: '❌ Non' },
    ],
    items: [
      { t: 'Une copie de mes données', bin: 'yes' },
      { t: 'Corriger mon adresse, qui est fausse', bin: 'yes' },
      { t: 'Ne plus recevoir de publicité', bin: 'yes' },
      { t: 'Effacer mes données quand je n’ai plus de compte', bin: 'yes' },
      { t: 'Les données des autres clients', bin: 'no' },
      { t: 'Effacer une facture que la loi oblige à garder', bin: 'no' },
    ],
    explanation:
      'Tes droits portent sur tes données à toi. Et l’effacement a des limites : une entreprise peut garder ce que la loi l’oblige à conserver, comme les factures pour la comptabilité.',
  },
  {
    type: 'choice',
    context: 'Tu as demandé une copie de tes données à une entreprise, il y a deux mois. Pas de réponse.',
    prompt: 'Que peux-tu faire ?',
    options: [
      { t: 'Porter plainte auprès de l’Autorité de protection des données', ok: true },
      { t: 'Rien, il faut attendre leur bon vouloir' },
      { t: 'Prévenir la police' },
    ],
    explanation:
      'L’APD, l’Autorité de protection des données, veille au respect du RGPD en Belgique. La plainte est gratuite, et l’entreprise risque une amende.',
  },
]
