// Questions du module « Lire une URL », par difficulté croissante.
//
// type "pick" : l'URL est découpée en morceaux ; ceux qui ont une clé `c`
// sont cliquables, `c: true` marque le vrai nom de domaine.
// type "safe-or-trap" : un contexte + une URL, réponse "safe" ou "trap".

export const urlQuestions = [
  {
    type: 'pick',
    parts: [
      { t: 'https://' },
      { t: 'www', c: false },
      { t: '.' },
      { t: 'bpost.be', c: true },
      { t: '/suivi', c: false },
    ],
    explanation:
      'Le nom de domaine se trouve juste avant le premier « / » : ici bpost.be. « www » est un sous-domaine, et « /suivi » est le chemin vers une page du site.',
  },
  {
    type: 'pick',
    parts: [
      { t: 'https://' },
      { t: 'bpost.be', c: false },
      { t: '.' },
      { t: 'colis-suivi.com', c: true },
      { t: '/paiement', c: false },
    ],
    explanation:
      'Piège classique : « bpost.be » apparaît au début, mais ce n’est qu’un sous-domaine. Lis l’adresse de droite à gauche à partir du premier « / » : le vrai propriétaire est colis-suivi.com.',
  },
  {
    type: 'safe-or-trap',
    context: 'Tu reçois un SMS : « bpost : votre colis est bloqué, des frais de 1,99 € sont à régler. »',
    url: 'https://bpost-livraison.info/frais',
    answer: 'trap',
    explanation:
      'Le domaine est bpost-livraison.info, pas bpost.be. N’importe qui peut acheter un nom qui contient « bpost ». Et un SMS qui réclame un petit paiement urgent est une arnaque très répandue.',
  },
  {
    type: 'safe-or-trap',
    context: 'Tu veux te connecter à ton compte Google.',
    url: 'https://accounts.google.com/signin',
    answer: 'safe',
    explanation:
      'Le domaine est google.com, et « accounts » n’est qu’un sous-domaine qui appartient à Google. Une adresse peut avoir plusieurs morceaux avant le domaine sans être dangereuse.',
  },
  {
    type: 'pick',
    parts: [
      { t: 'https://' },
      { t: 'secure', c: false },
      { t: '.' },
      { t: 'paypal.com', c: false },
      { t: '.' },
      { t: 'verification-compte.net', c: true },
      { t: '/login', c: false },
    ],
    explanation:
      'Les mots « secure » et « paypal.com » servent à rassurer, mais le domaine est verification-compte.net. PayPal n’a rien à voir avec ce site.',
  },
  {
    type: 'safe-or-trap',
    context: 'Un e-mail te demande de confirmer ton compte PayPal via ce lien.',
    url: 'https://www.paypa1.com/fr/signin',
    answer: 'trap',
    explanation:
      'Regarde bien : « paypa1 » avec le chiffre 1 à la place de la lettre l. Ces domaines sosies imitent les vrais à une lettre près.',
  },
  {
    type: 'safe-or-trap',
    context: 'Un message t’invite à vérifier ton compte Microsoft.',
    url: 'https://www.rnicrosoft.com/account',
    answer: 'trap',
    explanation:
      '« rn » (r + n) ressemble à « m » quand on lit vite : rnicrosoft.com n’est pas microsoft.com. Pour un compte important, tape toi-même l’adresse ou passe par tes favoris.',
  },
  {
    type: 'pick',
    parts: [
      { t: 'https://' },
      { t: 'www', c: false },
      { t: '.' },
      { t: 'netflix.com', c: true },
      { t: '/browse', c: false },
      { t: '?ref=compte-suspendu.net', c: false },
    ],
    explanation:
      'Ce qui suit le « ? » est un paramètre : c’est du texte transmis au site, pas une destination. Le domaine reste netflix.com.',
  },
  {
    type: 'safe-or-trap',
    context: 'La page affiche un cadenas 🔒 dans la barre d’adresse. Elle te demande tes codes bancaires ING.',
    url: 'https://ing-be-securite.com/login',
    answer: 'trap',
    explanation:
      'Le cadenas (HTTPS) veut seulement dire que la connexion est chiffrée. Il ne dit rien sur l’honnêteté du site : les escrocs ont aussi des cadenas. Le domaine ing-be-securite.com n’est pas ing.be.',
  },
  {
    type: 'pick',
    parts: [
      { t: 'https://' },
      { t: 'myminfin.be', c: false },
      { t: '@' },
      { t: 'remboursement-impots.eu', c: true },
      { t: '/dossier', c: false },
    ],
    explanation:
      'Astuce de pirate : tout ce qui est avant un « @ » dans une adresse n’est pas le site visité. Le navigateur va sur remboursement-impots.eu. Le vrai MyMinfin est sur myminfin.be.',
  },
  {
    type: 'pick',
    parts: [
      { t: 'https://' },
      { t: 'www', c: false },
      { t: '.' },
      { t: 'amazon.co.uk', c: false },
      { t: '.' },
      { t: 'offres-noel.shop', c: true },
      { t: '/', c: false },
    ],
    explanation:
      'La dernière extension est « .shop », donc le domaine est offres-noel.shop. Tout ce qui précède, y compris « amazon.co.uk », n’est qu’un décor.',
  },
  {
    type: 'safe-or-trap',
    context: 'Tu tapes toi-même l’adresse de ta banque pour consulter tes comptes.',
    url: 'https://www.ing.be/fr/particuliers',
    answer: 'safe',
    explanation:
      'Le domaine est bien ing.be. Taper soi-même l’adresse ou utiliser un favori reste le moyen le plus sûr d’arriver sur le bon site.',
  },
]
