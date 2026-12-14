// Questions du module « Comment fonctionne internet ».
//
// type "order" : `steps` donne les étapes dans le bon ordre ; le jeu les mélange.
// type "choice" : un `context` facultatif, une `prompt` et des `options` ;
// une seule option a `ok: true`. Un `code` facultatif affiche un bloc de code.

export const webQuestions = [
  {
    type: 'choice',
    prompt: 'Qu’est-ce qu’un serveur ?',
    options: [
      { t: 'Une personne du support technique qui répond à tes questions' },
      { t: 'Un ordinateur allumé en permanence qui répond aux demandes d’autres appareils', ok: true },
      { t: 'Le câble qui relie ta maison à internet' },
      { t: 'Un programme qui protège ton ordinateur des virus' },
    ],
    explanation:
      'Un serveur est un ordinateur, souvent dans un centre de données, qui attend des questions (« envoie-moi cette page », « montre-moi mes e-mails ») et y répond. Ton appareil, qui pose la question, est le client.',
  },
  {
    type: 'choice',
    context: 'Tu lis tes e-mails dans l’appli de ton téléphone.',
    prompt: 'Où se trouvent tes e-mails ?',
    options: [
      { t: 'Uniquement dans ton téléphone' },
      { t: 'Sur le serveur de ton fournisseur d’e-mail : l’appli va les chercher', ok: true },
      { t: 'Dans ta box internet' },
    ],
    explanation:
      'Tes e-mails sont rangés sur le serveur de ton fournisseur (Gmail, Outlook…). L’appli lui demande les nouveaux messages et les affiche. C’est pour ça que tu les retrouves sur un autre appareil, et que ce fournisseur y a accès.',
  },
  {
    type: 'choice',
    prompt: 'À quoi sert le DNS ?',
    options: [
      { t: 'À chiffrer ce que tu envoies sur internet' },
      { t: 'À traduire un nom de site (bpost.be) en adresse IP', ok: true },
      { t: 'À bloquer les sites dangereux' },
      { t: 'À stocker les pages des sites web' },
    ],
    explanation:
      'Le DNS est l’annuaire d’internet : les ordinateurs ne connaissent que des numéros (adresses IP). Le DNS retrouve le numéro qui correspond au nom que tu as tapé.',
  },
  {
    type: 'order',
    prompt: 'Remets dans l’ordre ce qui se passe quand tu ouvres une page web.',
    steps: [
      'Tu tapes bpost.be dans la barre d’adresse',
      'Le DNS donne l’adresse IP de bpost.be',
      'Ta demande voyage de routeur en routeur jusqu’au serveur',
      'Le serveur renvoie la page',
      'Ton navigateur affiche la page',
    ],
    explanation:
      'D’abord trouver l’adresse (DNS), ensuite y aller (le réseau), enfin recevoir la réponse. Tout ça prend en général moins d’une seconde.',
  },
  {
    type: 'choice',
    prompt: 'Une adresse IP, c’est…',
    options: [
      { t: 'Ton adresse e-mail' },
      { t: 'Le mot de passe de ton Wi-Fi' },
      { t: 'Un numéro qui sert à acheminer les données jusqu’à un appareil', ok: true },
      { t: 'Un code secret qui protège ton ordinateur' },
    ],
    explanation:
      'Comme une adresse postale, l’adresse IP dit où livrer les données. Ce n’est pas un secret : chaque site que tu visites la voit, sinon il ne pourrait pas te répondre.',
  },
  {
    type: 'order',
    prompt: 'Ta demande part de ton téléphone. Remets dans l’ordre les étapes de son trajet.',
    steps: [
      'Ton téléphone',
      'Ta box Wi-Fi',
      'Ton fournisseur d’accès (Proximus, Orange, Telenet…)',
      'Les routeurs d’internet',
      'Le serveur du site',
    ],
    explanation:
      'Ta demande passe par plusieurs intermédiaires avant d’arriver. Chacun pourrait la lire si elle n’était pas chiffrée : c’est tout l’intérêt du HTTPS.',
  },
  {
    type: 'choice',
    context: 'L’adresse du site commence par https://, et ton navigateur affiche un cadenas 🔒.',
    prompt: 'Qu’est-ce que ce https:// garantit ?',
    options: [
      { t: 'Que le site est honnête' },
      { t: 'Que le site a été vérifié par ta banque ou par la police' },
      { t: 'Que la connexion entre toi et ce site est chiffrée', ok: true },
      { t: 'Que le site ne contient pas de virus' },
    ],
    explanation:
      'https:// veut seulement dire que personne ne peut lire les échanges en route. Un site d’arnaque peut l’obtenir en quelques minutes, gratuitement : il protège alors… ta conversation avec l’escroc. C’est pour ça que Chrome n’affiche plus de cadenas depuis 2023.',
  },
  {
    type: 'choice',
    context: 'Dans un café, tu es connecté·e au Wi-Fi gratuit. Tu ouvres https://www.ing.be et tu te connectes à ton compte.',
    prompt: 'Que peut voir la personne qui gère ce Wi-Fi ?',
    options: [
      { t: 'Tout, y compris ton mot de passe' },
      { t: 'Que tu vas sur ing.be, mais pas ton mot de passe ni tes opérations', ok: true },
      { t: 'Rien du tout, même pas le nom du site' },
    ],
    explanation:
      'Avec HTTPS, le contenu est chiffré : mot de passe, pages, montants restent illisibles. Mais le nom du site (ing.be) reste visible pour le réseau, qui doit savoir où envoyer ta demande.',
  },
  {
    type: 'choice',
    context: 'Sur ce même Wi-Fi, un site dont l’adresse commence par http:// (sans « s ») te demande ton mot de passe.',
    prompt: 'Que se passe-t-il si tu le tapes ?',
    options: [
      { t: 'Rien de grave : le Wi-Fi a un mot de passe, donc c’est protégé' },
      { t: 'Ton mot de passe voyage en clair : le réseau peut le lire', ok: true },
      { t: 'Le navigateur le chiffre automatiquement' },
    ],
    explanation:
      'Sans le « s » de https, rien n’est chiffré : chaque intermédiaire peut lire ce que tu envoies. Le mot de passe du Wi-Fi ne protège pas des autres personnes connectées au même réseau, ni de celui qui le gère.',
  },
  {
    type: 'choice',
    context: 'À l’hôtel, tu ouvres le site de ta banque. Le navigateur affiche : « Votre connexion n’est pas privée ».',
    prompt: 'Que fais-tu ?',
    options: [
      { t: 'Je clique sur « Continuer quand même », c’est le site de ma banque' },
      { t: 'Je ferme la page et je réessaie plus tard, par exemple avec mes données mobiles', ok: true },
      { t: 'Je redémarre le navigateur puis je continue' },
    ],
    explanation:
      'Cet avertissement veut dire que le navigateur n’arrive pas à vérifier qu’il parle au vrai site. Ça peut être une panne, mais aussi quelqu’un qui s’intercale sur le réseau. Pour ta banque, ne prends pas le risque.',
  },
  {
    type: 'choice',
    context: 'Une fenêtre s’ouvre : « ALERTE ! Votre adresse IP 198.51.100.27 a été piratée. Appelez immédiatement le support au 02 … ».',
    prompt: 'Qu’en penses-tu ?',
    options: [
      { t: 'C’est grave : mon adresse IP est secrète, il faut appeler' },
      { t: 'C’est une arnaque : n’importe quel site connaît mon adresse IP', ok: true },
      { t: 'Il faut éteindre ma box pour changer d’adresse IP, puis appeler' },
    ],
    explanation:
      'Ton adresse IP n’est pas un secret : tout site que tu visites la voit forcément. L’afficher ne prouve rien. C’est une arnaque au faux support technique : ferme l’onglet et n’appelle jamais ce numéro.',
  },
  {
    type: 'choice',
    context: 'Tu t’es connecté·e hier à ta boutique en ligne. Aujourd’hui, tu rouvres le site : tu es toujours connecté·e, sans retaper ton mot de passe.',
    prompt: 'Comment le site sait-il que c’est toi ?',
    options: [
      { t: 'Il reconnaît ton visage grâce à la caméra' },
      { t: 'Ton navigateur lui présente le cookie reçu hier, comme un badge', ok: true },
      { t: 'Le serveur se souvient de toutes les personnes qui sont passées' },
    ],
    explanation:
      'Le serveur ne se souvient de rien d’une demande à l’autre. À ta connexion, il a donné un cookie à ton navigateur, qui le lui présente à chaque visite. Efface tes cookies, et tu devras te reconnecter.',
  },
]
