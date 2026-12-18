// Questions du module « Mises à jour et antivirus ».
//
// type "choice" : voir web-questions.js.
// type "sort" : voir central-questions.js.
// type "verdict" : voir email-questions.js.

export const appareilQuestions = [
  {
    type: 'choice',
    prompt: 'À quoi sert surtout une mise à jour ?',
    options: [
      { t: 'À changer l’apparence des menus' },
      { t: 'À corriger des failles, ces erreurs par lesquelles un pirate peut entrer', ok: true },
      { t: 'À ralentir les vieux appareils pour en faire acheter de nouveaux' },
    ],
    explanation:
      'Une mise à jour apporte parfois des nouveautés, mais surtout des corrections de sécurité. Dès qu’une correction est publiée, les pirates savent où chercher : ceux qui n’ont pas mis à jour deviennent les cibles.',
  },
  {
    type: 'choice',
    context: 'Depuis deux semaines, ton ordinateur affiche « Redémarrer pour terminer la mise à jour ». Tu cliques toujours sur « Plus tard ».',
    prompt: 'Es-tu protégé·e par cette mise à jour ?',
    options: [
      { t: 'Oui : elle est téléchargée, c’est l’essentiel' },
      { t: 'Non : la correction ne s’applique qu’après le redémarrage', ok: true },
      { t: 'À moitié : la moitié des failles sont corrigées' },
    ],
    explanation:
      'Tant que l’appareil n’a pas redémarré, il fait tourner l’ancienne version, avec ses failles. La serrure neuve est livrée, mais pas encore posée.',
  },
  {
    type: 'choice',
    prompt: 'Comment un antivirus reconnaît-il un malware déjà connu ?',
    options: [
      { t: 'Il compare chaque fichier à une liste d’empreintes de malwares, mise à jour plusieurs fois par jour', ok: true },
      { t: 'Il lit le nom du fichier' },
      { t: 'Il demande à l’utilisateur si le fichier est dangereux' },
    ],
    explanation:
      'Chaque malware repéré reçoit une sorte d’empreinte digitale, ajoutée à la liste de l’antivirus. C’est efficace pour les malwares connus, mais pas pour un malware tout neuf : d’où la surveillance du comportement.',
  },
  {
    type: 'choice',
    context: 'Un pirate vient de créer un nouveau malware. Personne ne l’a encore jamais vu.',
    prompt: 'Ton antivirus peut-il l’arrêter ?',
    options: [
      { t: 'Non, jamais : il ne connaît que les malwares déjà repérés' },
      { t: 'Oui, toujours : un antivirus à jour arrête tout' },
      { t: 'Parfois : il peut le repérer à son comportement suspect, sans garantie', ok: true },
    ],
    explanation:
      'Un programme qui modifie des centaines de fichiers d’un coup ou fouille dans les mots de passe se fait remarquer. Mais un malware discret peut passer. L’antivirus réduit le risque, il ne le supprime pas.',
  },
  {
    type: 'sort',
    prompt: 'Dans chaque situation, l’antivirus peut-il t’aider ?',
    bins: [
      { id: 'av', label: '🛡️ Il peut aider' },
      { id: 'you', label: '🧠 C’est à toi de jouer' },
    ],
    items: [
      { t: 'Une pièce jointe contient un malware déjà connu', bin: 'av' },
      { t: 'Un programme se met à chiffrer tous tes fichiers', bin: 'av' },
      { t: 'Un faux conseiller bancaire t’appelle', bin: 'you' },
      { t: 'Une boutique où tu as un compte se fait voler ses données', bin: 'you' },
      { t: 'Un e-mail te demande de répondre avec ton mot de passe', bin: 'you' },
    ],
    explanation:
      'L’antivirus surveille les programmes. Quand l’arnaque passe par une conversation, un e-mail ou un serveur qui n’est pas le tien, il ne voit rien : c’est ta vigilance qui compte.',
  },
  {
    type: 'choice',
    context: 'Tu as un ordinateur récent sous Windows 11, avec les mises à jour automatiques activées.',
    prompt: 'Dois-tu acheter un antivirus ?',
    options: [
      { t: 'Oui, sans antivirus payant l’ordinateur n’est pas protégé' },
      { t: 'Pas forcément : Microsoft Defender est intégré et suffit à la plupart des gens', ok: true },
      { t: 'Oui, et même deux, pour être doublement protégé' },
    ],
    explanation:
      'Defender est activé d’office et bien classé par les laboratoires de tests indépendants. Un antivirus payant ajoute surtout des extras (VPN, contrôle parental…). Et deux antivirus en même temps se gênent.',
  },
  {
    type: 'choice',
    prompt: 'Comment un antivirus gratuit d’une autre marque que ton système peut-il gagner de l’argent ?',
    options: [
      { t: 'Il est financé par l’État' },
      { t: 'En te poussant vers sa version payante, et parfois en exploitant tes données', ok: true },
      { t: 'Il ne gagne rien, ce sont des bénévoles' },
    ],
    explanation:
      'En 2024, Avast a été condamné aux États-Unis et en Tchéquie pour avoir revendu l’historique de navigation des utilisateurs de son antivirus gratuit. L’antivirus intégré à ton système, lui, est payé avec l’appareil.',
  },
  {
    type: 'choice',
    context: 'En pleine lecture d’un article, une page s’affiche avec une sirène : « Votre ordinateur est infecté par 5 virus ! Appelez immédiatement le support technique au numéro ci-dessous. »',
    prompt: 'Que fais-tu ?',
    options: [
      { t: 'J’appelle : il faut agir vite' },
      { t: 'Je ferme l’onglet, ou le navigateur : un site ne peut pas analyser mon ordinateur', ok: true },
      { t: 'Je télécharge l’antivirus proposé par la page' },
    ],
    explanation:
      'C’est une fausse alerte : une page web n’a pas accès à ton ordinateur. Si tu appelles, un faux technicien te demandera d’installer un programme pour prendre la main, puis de payer.',
  },
  {
    type: 'verdict',
    email: {
      fromName: 'Norton Service Client',
      fromAddress: 'facturation@norton-renouvellement.net',
      to: 'camille.martin@exemple.be',
      subject: 'Confirmation de paiement : Norton 360 Deluxe (3 ans)',
      date: 'Aujourd’hui, 10:22',
      body: [
        ['Bonjour,'],
        ['Votre abonnement Norton 360 Deluxe a été renouvelé automatiquement pour 3 ans.'],
        ['Montant débité : 299,99 €'],
        ['Si vous n’êtes pas à l’origine de cet achat, appelez notre service d’annulation dans les 24 heures au +44 20 7946 0958 pour être remboursé.'],
        ['Merci de votre confiance, l’équipe Norton'],
      ],
    },
    answer: 'phish',
    explanation:
      'Arnaque : l’adresse est norton-renouvellement.net, le montant élevé et le délai de 24 heures te poussent à appeler. Au téléphone, le faux service client te fait installer un programme « pour le remboursement » et prend la main sur ton ordinateur. Si tu as un doute, regarde tes abonnements sur ton compte bancaire, sans appeler.',
  },
]
