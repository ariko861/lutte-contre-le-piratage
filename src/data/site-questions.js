// Questions du module « Comment marche ce site ? ».
//
// type "choice" : voir web-questions.js ; `code` (facultatif) affiche un bloc de code.
// type "sort" : voir central-questions.js.
//
// Les extraits `messageCode` et `scoreCode` sont tirés du vrai code du site (voir
// src/lib/site/source.js) : si ce code change, vérifier que les réponses restent justes.
import { messageCode, scoreCode } from '../lib/site/source.js'

export const siteQuestions = [
  {
    type: 'choice',
    prompt: 'Sur ce site, tu passes d’une leçon à l’autre. Que se passe-t-il ?',
    options: [
      { t: 'Ton navigateur demande la nouvelle leçon au serveur' },
      { t: 'Le programme déjà téléchargé l’affiche, sans rien demander au serveur', ok: true },
      { t: 'Le serveur enregistre la leçon que tu ouvres' },
    ],
    explanation:
      'Toutes les leçons sont arrivées d’un coup, au premier chargement, dans le programme JavaScript. Changer de leçon, c’est juste ce programme qui affiche une autre partie de ce qu’il contient déjà.',
  },
  {
    type: 'choice',
    context: 'Un morceau du code de ce site :',
    code: messageCode,
    prompt: 'Tu réponds juste à 6 questions sur 8. Quel message s’affiche ?',
    options: [
      { t: '« Sans faute ! … »' },
      { t: '« Très bon réflexe. … »', ok: true },
      { t: '« Pas mal ! … »' },
      { t: '« Les pièges sont bien cachés. … »' },
    ],
    explanation:
      '6 divisé par 8, ça fait 0,75. Ce n’est pas 1, donc pas « Sans faute », mais c’est bien plus grand ou égal à 0,75 : le programme renvoie « Très bon réflexe » et s’arrête là. Tu pourras vérifier à la fin de ce quiz.',
  },
  {
    type: 'choice',
    context: 'On reprend le morceau de code de la question précédente.',
    prompt: 'Ce code est-il vraiment celui qui fait tourner la page que tu regardes ?',
    options: [
      { t: 'Non, c’est un exemple inventé pour le quiz' },
      { t: 'Oui, et ton navigateur l’a reçu exactement sous cette forme' },
      { t: 'Oui, mais ton navigateur l’a reçu traduit et compacté', ok: true },
    ],
    explanation:
      'C’est un extrait du vrai code, copié automatiquement dans ce quiz à partir des fichiers du site : si on change un message, la question change aussi. Mais avant la mise en ligne, ce code est traduit et compacté. Ton navigateur reçoit la même logique, écrite en version illisible et plus légère.',
  },
  {
    type: 'choice',
    context: 'Les règles du score de ce quiz, dans le code :',
    code: scoreCode,
    prompt: 'Ta première bonne réponse rapporte 100 points. Combien rapporte la deuxième, juste après ?',
    options: [{ t: '100' }, { t: '125', ok: true }, { t: '200' }, { t: '25' }],
    explanation:
      '100 points de base, plus 25 parce que c’est ta deuxième bonne réponse d’affilée. La troisième en rapportera 150, et le bonus s’arrête à +100. Regarde les points affichés après chaque réponse : le code dit vrai.',
  },
  {
    type: 'choice',
    prompt: 'Une seule de ces lignes n’est pas dans le code de ce site. Laquelle ?',
    options: [
      { t: 'localStorage.setItem(bestKey(current), String(r.score))' },
      { t: 'fetch("https://serveur.example/scores", { method: "POST", body: score })', ok: true },
      { t: 'if (ratio === 1) return \'Sans faute ! Les pirates vont devoir se lever tôt.\'' },
    ],
    explanation:
      'fetch sert à parler à un serveur ; ici, il enverrait ton score. Ce site ne fait jamais ça : la première ligne range ton score dans le carnet de ton navigateur (le localStorage), et la troisième choisit le message de fin.',
  },
  {
    type: 'choice',
    prompt: 'Au milieu d’une leçon de ce site, tu passes en mode avion. Que se passe-t-il ?',
    options: [
      { t: 'La page se fige : il faut du réseau pour continuer' },
      { t: 'Tout continue de fonctionner, leçons et quiz compris', ok: true },
      { t: 'Tu perds ton meilleur score' },
    ],
    explanation:
      'Le programme est déjà dans ton navigateur et n’a plus besoin du serveur. Au pire, une police d’écriture pas encore téléchargée sera remplacée par une autre. Par contre, recharger la page demandera de nouveau le réseau.',
  },
  {
    type: 'sort',
    prompt: 'Pour ce site, qu’est-ce que le serveur voit passer, et qu’est-ce qui reste dans ton navigateur ?',
    bins: [
      { id: 'server', label: '🖥️ Le serveur le voit' },
      { id: 'browser', label: '🔒 Reste dans ton navigateur' },
    ],
    items: [
      { t: 'Ta première visite sur la page', bin: 'server' },
      { t: 'Ton adresse sur internet (adresse IP)', bin: 'server' },
      { t: 'Tes réponses aux quiz', bin: 'browser' },
      { t: 'Ton meilleur score', bin: 'browser' },
      { t: 'Le thème que tu as choisi', bin: 'browser' },
      { t: 'Les leçons que tu ouvres', bin: 'browser' },
    ],
    explanation:
      'Comme pour tout site, le serveur reçoit la demande de départ, avec ton adresse IP et l’heure. Ensuite, tout se passe chez toi : tes clics, tes réponses et tes scores ne quittent pas ton navigateur.',
  },
  {
    type: 'choice',
    prompt: 'Tu effaces les données de navigation de ton navigateur. Que devient ton meilleur score sur ce site ?',
    options: [
      { t: 'Il est effacé : il n’était gardé que dans ton navigateur', ok: true },
      { t: 'Rien : il est sauvegardé sur le serveur du site' },
      { t: 'Il est envoyé au créateur du site avant d’être effacé' },
    ],
    explanation:
      'Le score est rangé dans le localStorage, le carnet que ton navigateur garde pour chaque site. Effacer les données vide ce carnet. Pour la même raison, ton score n’apparaît pas sur ton téléphone si tu as joué sur l’ordinateur.',
  },
  {
    type: 'choice',
    prompt: 'Quelle est la grande différence entre un cookie et le carnet du navigateur (localStorage) ?',
    options: [
      { t: 'Aucune, ce sont deux noms pour la même chose' },
      { t: 'Le cookie est renvoyé au serveur à chaque visite, le carnet reste dans ton navigateur', ok: true },
      { t: 'Le carnet est envoyé au serveur, le cookie reste dans ton navigateur' },
    ],
    explanation:
      'Le cookie est comme un badge : ton navigateur le présente au site à chaque demande, et le site te reconnaît. Le carnet, lui, ne quitte pas ton navigateur. Ce site n’utilise que le carnet : il n’a pas besoin de te reconnaître.',
  },
  {
    type: 'choice',
    context: 'Les bonnes réponses de ce quiz sont dans le programme que ton navigateur a téléchargé.',
    prompt: 'Une banque pourrait-elle vérifier ton code secret de la même façon, dans ton navigateur ?',
    options: [
      { t: 'Oui, c’est plus rapide et tout aussi sûr' },
      { t: 'Non : tout ce qui arrive dans ton navigateur peut être lu, elle le vérifie sur son serveur', ok: true },
      { t: 'Oui, à condition que le code soit compacté' },
    ],
    explanation:
      'Le code compacté est difficile à lire, mais pas secret : quelqu’un de motivé finit toujours par s’y retrouver. Un site sérieux garde ses secrets et fait ses vérifications importantes sur son serveur.',
  },
]
