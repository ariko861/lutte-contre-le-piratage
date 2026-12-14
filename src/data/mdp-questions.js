// Questions du module « Mots de passe et double vérification ».
//
// type "choice" : voir web-questions.js.
// type "sort" : voir central-questions.js.
//
// Les durées citées supposent 10 milliards d'essais par seconde, comme le schéma
// de la leçon (src/lib/mdp/Strength.svelte).

export const mdpQuestions = [
  {
    type: 'choice',
    prompt: 'Lequel de ces mots de passe est le plus solide ?',
    options: [
      { t: 'P@ssw0rd!' },
      { t: 'Emma2015' },
      { t: 'gaufre-phare-trottinette-citron-nuage', ok: true },
      { t: 'azerty123' },
    ],
    explanation:
      'Les trois autres sont dans les listes des pirates : P@ssw0rd! n’est que « password » déguisé, et un prénom suivi d’une année fait partie des premières choses essayées. Cinq mots au hasard, c’est long, et c’est imprévisible.',
  },
  {
    type: 'sort',
    prompt: 'Dans les listes des pirates, ou vraiment difficile à deviner ?',
    bins: [
      { id: 'weak', label: '🎯 Vite deviné' },
      { id: 'strong', label: '🛡️ Difficile à deviner' },
    ],
    items: [
      { t: 'motdepasse', bin: 'weak' },
      { t: 'Le prénom de ton chien et ton année de naissance', bin: 'weak' },
      { t: 's0l3il!', bin: 'weak' },
      { t: 'Les paroles d’une chanson connue', bin: 'weak' },
      { t: 'Cinq mots tirés au hasard', bin: 'strong' },
      { t: 'Un long mot de passe inventé par un gestionnaire', bin: 'strong' },
    ],
    explanation:
      'Les pirates essaient d’abord les mots de passe déjà vus dans des fuites, les informations personnelles et les variantes « malines » (chiffres à la place des lettres). Ce qui résiste, c’est le vrai hasard.',
  },
  {
    type: 'choice',
    context: 'Deux mots de passe tirés au hasard : 8 caractères (minuscules, majuscules, chiffres, symboles), ou 12 caractères en minuscules seulement.',
    prompt: 'Lequel faut-il le plus de temps pour trouver en essayant tout ?',
    options: [
      { t: 'Les 8 caractères compliqués' },
      { t: 'Les 12 minuscules', ok: true },
      { t: 'C’est pareil' },
    ],
    explanation:
      'Avec 10 milliards d’essais par seconde, les 8 caractères compliqués tombent en une semaine environ, les 12 minuscules en près de 4 mois. Chaque caractère en plus multiplie le travail : la longueur compte plus que les symboles.',
  },
  {
    type: 'choice',
    context: 'Sam utilise le même mot de passe, très solide, pour tous ses comptes. Le site d’un club de sport où il est inscrit se fait voler sa base de données.',
    prompt: 'Qu’est-ce qui est en danger ?',
    options: [
      { t: 'Seulement son compte au club de sport' },
      { t: 'Tous ses comptes : les pirates vont essayer ce mot de passe partout', ok: true },
      { t: 'Rien : son mot de passe est très solide' },
    ],
    explanation:
      'Un mot de passe solide ne protège pas d’une fuite : le pirate n’a pas besoin de le deviner, il l’a. Avec un mot de passe différent par site, seul le compte du club serait touché.',
  },
  {
    type: 'choice',
    prompt: 'Si tu ne devais bien protéger qu’un seul compte, lequel choisir ?',
    options: [
      { t: 'Ton compte de réseau social' },
      { t: 'Ta messagerie e-mail', ok: true },
      { t: 'Ton compte de boutique en ligne' },
    ],
    explanation:
      'Avec « Mot de passe oublié ? », la plupart des sites envoient un lien de réinitialisation par e-mail. Celui qui contrôle ton e-mail peut donc prendre la main sur presque tous tes autres comptes.',
  },
  {
    type: 'choice',
    prompt: 'Un gestionnaire de mots de passe, c’est…',
    options: [
      { t: 'Un coffre-fort qui retient tes mots de passe : tu n’en retiens plus qu’un', ok: true },
      { t: 'Un service de ta banque qui choisit un mot de passe pour toi' },
      { t: 'Une liste de mots de passe dans un fichier sur ton bureau' },
    ],
    explanation:
      'Le gestionnaire chiffre tes mots de passe, en invente de très solides et les remplit à ta place. En bonus, il refuse de remplir un faux site dont l’adresse ne correspond pas. Il en existe dans les navigateurs, les téléphones, ou en appli dédiée.',
  },
  {
    type: 'choice',
    context: 'Tu as oublié ton mot de passe. Le site t’envoie un e-mail : « Votre mot de passe est : Soleil2019 ».',
    prompt: 'Qu’est-ce que ça t’apprend ?',
    options: [
      { t: 'Rien de spécial, c’est pratique' },
      { t: 'Le site garde ton mot de passe tel quel, au lieu de son empreinte : mauvais signe', ok: true },
      { t: 'Que ton compte a été piraté' },
    ],
    explanation:
      'Un site sérieux ne garde que l’empreinte de ton mot de passe : il est incapable de te le renvoyer, il t’envoie plutôt un lien pour en choisir un nouveau. Ici, une fuite livrerait ton mot de passe en clair. Change-le, et ne l’utilise nulle part ailleurs.',
  },
  {
    type: 'choice',
    context: 'Un pirate a volé ton mot de passe. Mais tu as activé la double vérification.',
    prompt: 'Que se passe-t-il quand il essaie de se connecter ?',
    options: [
      { t: 'Il entre quand même : il a le mot de passe' },
      { t: 'Il est bloqué : il lui manque la confirmation sur ton téléphone', ok: true },
      { t: 'Ton compte est supprimé' },
    ],
    explanation:
      'La double vérification demande quelque chose que tu sais (le mot de passe) et quelque chose que tu as (ton téléphone). Si tu reçois une demande de confirmation que tu n’as pas lancée, refuse-la, et change ton mot de passe.',
  },
  {
    type: 'choice',
    context: 'Quelqu’un t’appelle de la part du « service de sécurité » de ta banque : ton compte serait attaqué. Pour le bloquer, il te demande de lire le code que tu viens de recevoir par SMS.',
    prompt: 'Que fais-tu ?',
    options: [
      { t: 'Je lui lis le code : c’est pour protéger mon compte' },
      { t: 'Je raccroche : un code reçu ne se donne jamais à personne', ok: true },
      { t: 'Je lui donne seulement la moitié du code' },
    ],
    explanation:
      'C’est le pirate qui vient de déclencher l’envoi du code, en essayant de se connecter à ton compte. Ta banque ne te demandera jamais un code ni une validation. Raccroche, et rappelle ta banque au numéro inscrit sur ta carte.',
  },
  {
    type: 'choice',
    prompt: 'Pourquoi les clés d’accès (« passkeys ») protègent-elles contre l’hameçonnage ?',
    options: [
      { t: 'Elles sont plus longues qu’un mot de passe' },
      { t: 'Elles ne fonctionnent qu’avec le vrai site : un faux site ne peut rien en tirer', ok: true },
      { t: 'Elles changent tous les jours' },
    ],
    explanation:
      'Avec une clé d’accès, il n’y a rien à taper, donc rien à donner par erreur. Ton appareil vérifie lui-même l’adresse du site avant d’utiliser la clé.',
  },
]
