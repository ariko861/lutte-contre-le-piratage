// Questions du module « Le « gratuit » et tes données ».
//
// type "choice" : voir web-questions.js.
// type "sort" : voir central-questions.js.
// type "order" : voir web-questions.js.

export const gratuitQuestions = [
  {
    type: 'choice',
    prompt: 'Comment Facebook et Instagram gagnent-ils la plus grande partie de leur argent ?',
    options: [
      { t: 'Avec les abonnements de leurs utilisateurs' },
      { t: 'En vendant aux publicitaires la possibilité de te montrer leurs publicités', ok: true },
      { t: 'Grâce à des aides publiques' },
    ],
    explanation:
      'En 2024, plus de 95 % de l’argent gagné par Meta venait de la publicité. Plus le service te connaît, plus il peut faire payer cher une publicité bien ciblée.',
  },
  {
    type: 'choice',
    context:
      'Lina n’a jamais parlé de sa grossesse en ligne. Mais elle a cherché « nausées le matin », acheté de la crème hydratante sans parfum et regardé des vidéos sur les prénoms.',
    prompt: 'Une appli peut-elle deviner qu’elle attend un enfant ?',
    options: [
      { t: 'Non : elle ne l’a jamais dit' },
      { t: 'Oui : en croisant ses recherches et ses achats, elle peut le déduire', ok: true },
      { t: 'Seulement si Lina l’écrit dans son profil' },
    ],
    explanation:
      'Les profils publicitaires reposent sur des déductions. Chaque indice seul ne dit pas grand-chose ; ensemble, ils dessinent un portrait, parfois très intime. Et parfois faux.',
  },
  {
    type: 'order',
    prompt: 'Tu ouvres une page d’actualités. Remets dans l’ordre ce qui se passe pour choisir la publicité affichée.',
    steps: [
      'La page s’ouvre, avec un emplacement publicitaire encore vide',
      'Le site envoie tes informations à des dizaines d’entreprises de publicité',
      'Chacune fait une offre, en quelques millisecondes',
      'La publicité de la plus offrante s’affiche',
    ],
    explanation:
      'Tout ça prend moins de temps qu’un clignement d’yeux. Et toutes les entreprises qui ont fait une offre ont reçu tes informations, même celles qui ont perdu.',
  },
  {
    type: 'choice',
    prompt: 'Tu regardes des chaussures sur une boutique en ligne. Le soir, tu les vois en publicité sur un site d’actualités qui n’a rien à voir. Pourquoi ?',
    options: [
      { t: 'C’est un hasard' },
      { t: 'Une même entreprise de publicité est présente sur les deux sites et t’a reconnu·e', ok: true },
      { t: 'Ton téléphone écoute tes conversations' },
    ],
    explanation:
      'Un même publicitaire, présent sur des milliers de sites, te reconnaît grâce à son cookie ou à l’empreinte de ton navigateur. Pas besoin d’écouter ton micro : ton historique de navigation suffit largement.',
  },
  {
    type: 'choice',
    prompt: 'Qu’est-ce qu’un courtier en données ?',
    options: [
      { t: 'Une entreprise qui rassemble des informations sur les gens et revend des profils', ok: true },
      { t: 'Un employé de banque qui gère tes placements' },
      { t: 'Un service public qui protège tes données' },
    ],
    explanation:
      'Les courtiers en données collectent des informations venues d’applis, de cartes de fidélité ou de listes publiques, et les revendent. Le RGPD leur impose de respecter tes droits, mais ce marché reste difficile à suivre.',
  },
  {
    type: 'sort',
    prompt: 'Ce service se finance-t-il surtout grâce à tes données ?',
    bins: [
      { id: 'data', label: '🎯 Publicité ciblée' },
      { id: 'other', label: '💶 Autrement' },
    ],
    items: [
      { t: 'Un réseau social gratuit', bin: 'data' },
      { t: 'Un moteur de recherche gratuit', bin: 'data' },
      { t: 'Wikipédia', bin: 'other' },
      { t: 'Un jeu mobile gratuit plein de publicités', bin: 'data' },
      { t: 'Le site de ta commune', bin: 'other' },
      { t: 'Une messagerie e-mail payante, sans publicité', bin: 'other' },
    ],
    explanation:
      'Wikipédia vit de dons, le site de ta commune de nos impôts, un service payant de ses abonnements. Mais attention : payer ne garantit pas toujours l’absence de pistage. Télévisions connectées ou voitures collectent aussi des données.',
  },
  {
    type: 'choice',
    prompt: '« Si c’est gratuit, c’est toi le produit. » Qu’en penser ?',
    options: [
      { t: 'C’est toujours vrai, sans exception' },
      { t: 'C’est souvent vrai, mais pas toujours : il faut se demander qui paie, et avec quoi', ok: true },
      { t: 'C’est faux : les services gratuits ne collectent rien' },
    ],
    explanation:
      'Beaucoup de services gratuits vivent de la publicité ciblée. Mais Wikipédia, les logiciels libres ou les services publics se financent autrement. Et certains produits payants pistent quand même.',
  },
  {
    type: 'sort',
    prompt: 'Est-ce que ça réduit le pistage ?',
    bins: [
      { id: 'yes', label: '✅ Ça aide' },
      { id: 'no', label: '❌ Ça ne change rien' },
    ],
    items: [
      { t: 'Cliquer « Tout refuser » sur les bannières de cookies', bin: 'yes' },
      { t: 'Couper la localisation des applis qui n’en ont pas besoin', bin: 'yes' },
      { t: 'Utiliser un bloqueur de traqueurs', bin: 'yes' },
      { t: 'Effacer ton historique dans « Mon activité » de Google', bin: 'yes' },
      { t: 'Mettre ton téléphone en mode sombre', bin: 'no' },
      { t: 'Changer ta photo de profil', bin: 'no' },
    ],
    explanation:
      'Chaque geste coupe un robinet : les cookies, la localisation, les traqueurs, l’historique gardé. On ne disparaît jamais complètement, mais on peut beaucoup réduire ce qu’on sait de nous.',
  },
]
