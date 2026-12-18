// Questions du module « Windows, macOS, Linux, Android… ».
//
// type "choice" : voir web-questions.js.
// type "order" : voir web-questions.js.
// type "sort" : voir central-questions.js.

export const osQuestions = [
  {
    type: 'choice',
    prompt: 'Un système d’exploitation, c’est…',
    options: [
      { t: 'Le programme qui fait tourner l’appareil et sur lequel tournent toutes les applis', ok: true },
      { t: 'Une appli qu’on télécharge pour aller sur internet' },
      { t: 'La partie matérielle de l’ordinateur : processeur, écran, clavier' },
    ],
    explanation:
      'Windows, macOS, Linux, Android ou iOS démarrent avant tout le reste. Ils gèrent l’écran, les fichiers, le réseau et la mémoire, et les applis comme Word ou WhatsApp leur demandent tout ce dont elles ont besoin.',
  },
  {
    type: 'order',
    prompt: 'Remets dans l’ordre ce qui se passe quand tu prends une photo dans WhatsApp.',
    steps: [
      'Tu appuies sur l’appareil photo dans WhatsApp',
      'WhatsApp demande la caméra au système',
      'Le système vérifie que tu as autorisé WhatsApp',
      'La caméra capte l’image',
      'Le système transmet l’image à WhatsApp',
    ],
    explanation:
      'L’appli ne touche jamais la caméra elle-même : elle passe par le système, qui vérifie l’autorisation. C’est ce passage obligé qui lui permet de te protéger.',
  },
  {
    type: 'sort',
    prompt: 'Qui est derrière chacun de ces systèmes ?',
    bins: [
      { id: 'apple', label: '🍎 Apple' },
      { id: 'microsoft', label: '🪟 Microsoft' },
      { id: 'linux', label: '🐧 Construit sur Linux' },
    ],
    items: [
      { t: 'macOS', bin: 'apple' },
      { t: 'Windows', bin: 'microsoft' },
      { t: 'iOS (iPhone)', bin: 'apple' },
      { t: 'Ubuntu', bin: 'linux' },
      { t: 'Android', bin: 'linux' },
    ],
    explanation:
      'Ubuntu est une distribution Linux. Android, lui, est fabriqué par Google, mais construit sur Linux, avec des services Google par-dessus. Apple fait macOS et iOS pour ses propres appareils, Microsoft fait Windows.',
  },
  {
    type: 'choice',
    prompt: 'Sur quel système tournent la plupart des serveurs qui affichent les sites web ?',
    options: [
      { t: 'Windows' },
      { t: 'macOS' },
      { t: 'Linux', ok: true },
    ],
    explanation:
      'Peu de gens ont Linux sur leur ordinateur, mais il fait tourner la grande majorité des serveurs, beaucoup de box internet et de télévisions, et tous les téléphones Android.',
  },
  {
    type: 'choice',
    context: 'Un ami t’envoie un programme, jeu.exe. Tu essaies de l’ouvrir sur ton Mac.',
    prompt: 'Que se passe-t-il ?',
    options: [
      { t: 'Il s’ouvre normalement : un programme marche partout' },
      { t: 'Il ne s’ouvre pas : un .exe est fait pour Windows', ok: true },
      { t: 'Le Mac le traduit automatiquement' },
    ],
    explanation:
      'Chaque système a sa façon de recevoir les demandes des applis : un programme est fait pour un système précis. C’est aussi vrai des virus : un virus pour Windows ne fait rien sur un Mac. Mais une arnaque par e-mail marche partout, car elle vise la personne.',
  },
  {
    type: 'choice',
    prompt: 'Pourquoi un même site web marche-t-il sur Windows, sur un Mac et sur un téléphone ?',
    options: [
      { t: 'Le site est réécrit pour chaque système' },
      { t: 'Il est écrit dans les langages du web, et chaque système a un navigateur pour les lire', ok: true },
      { t: 'Tous les systèmes sont en fait identiques' },
    ],
    explanation:
      'Le navigateur sert d’interprète : Firefox, Chrome ou Safari existent pour chaque système et lisent tous les mêmes langages du web. C’est pour ça que beaucoup de services sont d’abord des sites.',
  },
  {
    type: 'choice',
    context: 'Tu installes une appli « lampe de poche ». Elle demande l’accès à tes contacts et à ta position.',
    prompt: 'Que fais-tu ?',
    options: [
      { t: 'J’accepte : sinon elle ne marchera pas' },
      { t: 'Je refuse : une lampe n’a besoin ni de mes contacts ni de ma position', ok: true },
      { t: 'J’accepte : le système vérifie déjà que l’appli est honnête' },
    ],
    explanation:
      'Le système te pose la question, mais c’est toi qui décides. Une autorisation doit correspondre à ce que fait l’appli. Contacts et position ont de la valeur : certaines applis gratuites vivent de leur revente.',
  },
  {
    type: 'choice',
    context: 'Ton ordinateur est trop ancien pour passer à Windows 11. Il n’est pas inscrit aux mises à jour prolongées : Windows 10 n’y reçoit plus de corrections de sécurité.',
    prompt: 'Quelle est la meilleure option ?',
    options: [
      { t: 'Continuer comme avant : il marche encore très bien' },
      { t: 'Y installer un antivirus, ça remplace les mises à jour' },
      { t: 'Y installer une distribution Linux, gratuite et tenue à jour, ou ne plus l’utiliser pour la banque et les achats', ok: true },
    ],
    explanation:
      'Un système qui n’est plus suivi garde ses failles pour toujours, et un antivirus ne les referme pas. Linux peut redonner quelques années à un ordinateur que Windows 11 refuse.',
  },
]
