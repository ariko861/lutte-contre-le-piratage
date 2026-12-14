<script>
  // Leçon : comment fonctionne ce site lui-même. Un programme JavaScript téléchargé
  // une fois, qui ne parle plus au serveur ensuite. Les extraits de code viennent
  // du vrai code source (voir source.js).
  import Steps from '../Steps.svelte'
  import Code from '../code/Code.svelte'
  import Downloads from './Downloads.svelte'
  import Notebook from './Notebook.svelte'
  import { messageCode, saveCode, mirrorCode } from './source.js'

  let { onstart, onback } = $props()

  const emptyPage =
    '<html lang="fr">\n  <head>\n    <title>Luttons contre le piratage</title>\n    <script src="/assets/index-….js"></' +
    'script>\n    <link rel="stylesheet" href="/assets/index-….css">\n  </head>\n  <body>\n    <div id="app"></div>\n  </body>\n</html>'

  // Extrait réel du fichier reçu par le navigateur, messages raccourcis
  const minified =
    'function h(e){let t=e.correct/e.total;return t===1?`Sans faute ! …`:t>=.75?`Très bon réflexe. …`:t>=.5?`Pas mal ! …`:`Les pièges …`}'
</script>

{#snippet twoWays()}
  <p>Il y a deux grandes façons de fabriquer un site.</p>
  <ul class="pair">
    <li><strong>Le restaurant</strong> : à chaque clic, ton navigateur commande une nouvelle page au serveur, qui la prépare et l’envoie. C’est le cas de la plupart des sites : ta banque, un journal, une boutique.</li>
    <li><strong>Le panier pique-nique</strong> : tout est livré d’un coup, au début. Ensuite, tu te sers sans rien redemander. C’est ainsi que fonctionne ce site.</li>
  </ul>
  <p>Les leçons, les quiz, les réponses, les explications : tout est arrivé dans ton navigateur à la seconde où tu as ouvert la page.</p>
  <p class="note">Beaucoup d’applis mélangent les deux. Gmail, WhatsApp Web ou ta banque en ligne téléchargent elles aussi un programme au départ, mais elles continuent ensuite à échanger avec leur serveur : tes nouveaux messages, ton solde du jour. Ce site, lui, n’a plus rien à redemander.</p>
{/snippet}

{#snippet downloads()}
  <p>Ton navigateur tient la liste de tout ce qu’il a téléchargé. Voici, en direct, ce qu’il a reçu pour ce site :</p>
  <Downloads />
  <p>Une page, un programme, une feuille de style (les couleurs et la mise en page), et peut-être des polices d’écriture. C’est tout : ce site entier pèse moins qu’une photo prise avec ton téléphone.</p>
{/snippet}

{#snippet emptyHtml()}
  <p>La page HTML, celle que le serveur envoie en premier, est presque vide :</p>
  <Code code={emptyPage} />
  <p>Pas un mot de leçon, pas une question. Juste deux liens vers le programme et la feuille de style, et une boîte vide nommée <code>app</code>. C’est le <strong>programme JavaScript</strong> qui remplit cette boîte avec tout ce que tu vois.</p>
  <p class="note">Sur un ordinateur, essaie <kbd>Ctrl</kbd> + <kbd>U</kbd> (ou clic droit, « Afficher le code source ») : tu verras cette page vide.</p>
{/snippet}

{#snippet mirror()}
  <p>Voici le code qui écrit l’écran que tu es en train de lire :</p>
  <Code code={mirrorCode} />
  <p>Tu reconnais ce texte ? Et la ligne avec <code>Code</code> est celle qui affiche… ce code-ci.</p>
{/snippet}

{#snippet realCode()}
  <p>Un autre morceau du vrai programme. C’est lui qui choisira ton message à la fin du quiz :</p>
  <Code code={messageCode} />
  <ul class="words">
    <li><code>ratio</code> : une variable, tes bonnes réponses divisées par le nombre de questions. 3 sur 4, ça donne 0,75.</li>
    <li><code>if</code> veut dire « si » : c’est le SI du module « Les bases du code ».</li>
    <li><code>return</code> : le programme renvoie ce message et s’arrête là.</li>
  </ul>
  <p class="note">Ce site est écrit avec <strong>Svelte</strong>, un outil qui facilite l’écriture de JavaScript. Mais au bout du compte, ce que ton navigateur fait tourner, c’est du JavaScript.</p>
{/snippet}

{#snippet compact()}
  <p>Le code que tu viens de lire, c’est la version écrite pour des humains. Avant la mise en ligne, un outil le <strong>traduit</strong> et le <strong>compacte</strong> : il retire les espaces, raccourcit les noms, réécrit les SI en plus court. Voici le même morceau, tel que ton navigateur l’a reçu :</p>
  <Code code={minified} />
  <p>Même logique, même messages, mais illisible pour nous. Le fichier est plus léger, donc plus rapide à télécharger. C’est comme une valise bien pliée : tout y est, mais en moins de place.</p>
{/snippet}

{#snippet silence()}
  <p>Une fois le panier livré, ce site ne parle plus au serveur. Ni quand tu changes d’étape, ni quand tu réponds à un quiz.</p>
  <Downloads summary />
  <p>Essaie : passe en <strong>mode avion</strong>, puis continue la leçon ou lance le quiz. Tout fonctionne encore.</p>
  <p class="note">Pour être exact : les polices du thème « École » ou un logo peuvent arriver un peu plus tard, quand l’écran en a besoin. Et comme pour tout site, le serveur voit passer ta première visite (ton adresse sur internet, l’heure), mais rien de ce que tu fais ensuite.</p>
{/snippet}

{#snippet scores()}
  <p>Alors, où va ton meilleur score ? Nulle part : il est rangé dans un petit <strong>carnet</strong> que ton navigateur garde pour chaque site, le <code>localStorage</code>. Voici la ligne du programme qui l’y écrit :</p>
  <Code code={saveCode} />
  <Notebook />
  <p>Personne d’autre ne voit ce carnet, pas même la personne qui a créé ce site. En contrepartie, si tu effaces les données de ton navigateur, ou si tu changes d’appareil, ton score repart à zéro.</p>
{/snippet}

{#snippet cookies()}
  <p>Un <strong>cookie</strong> ressemble à ce carnet, avec une grande différence : c’est une petite étiquette que le site dépose dans ton navigateur, et que ton navigateur lui <strong>renvoie à chaque visite</strong>. Comme un badge qu’on présente à l’entrée : le site sait que c’est toi qui reviens.</p>
  <ul class="pair">
    <li><strong>Le carnet</strong> (<code>localStorage</code>) : reste dans ton navigateur, le serveur ne le voit pas.</li>
    <li><strong>Le cookie</strong> : repart vers le serveur, à chaque demande.</li>
  </ul>
  <p>Les cookies servent à rester connecté·e, à garder un panier d’achats… ou à te suivre de site en site pour la publicité. C’est pour ces derniers qu’on te demande « Accepter les cookies ? ».</p>
  <p class="note">Le programme de ce site ne dépose aucun cookie : il n’a ni compte à retenir, ni visiteur à suivre.</p>
{/snippet}

{#snippet visible()}
  <p>Le revers du panier : ce qui est dedans, tu peux le regarder. Les bonnes réponses du quiz sont dans le programme téléchargé. Quelqu’un de curieux pourrait les y trouver, et tricher. Ici, ce n’est pas grave : il n’y a rien à gagner. Et le code de ce site est de toute façon publié.</p>
  <p>Mais pour un site sérieux, c’est une règle de base : <strong>tout ce qui arrive dans ton navigateur peut être lu</strong>. Ta banque ne t’envoie donc jamais ton code secret pour le comparer chez toi : elle le vérifie <strong>sur son serveur</strong>, à l’abri.</p>
{/snippet}

{#snippet remember()}
  <div class="rule">
    <ul>
      <li>Ce site est un <strong>programme JavaScript</strong>, téléchargé en une fois quand tu ouvres la page.</li>
      <li>Ensuite, il tourne <strong>dans ton navigateur</strong>, sans plus parler au serveur. Tes réponses et tes scores restent chez toi.</li>
      <li>Ce que tu télécharges, tu peux le lire : un site sérieux garde ses secrets sur son serveur.</li>
    </ul>
  </div>
  <p>La plupart des sites, eux, échangent sans arrêt avec leur serveur, et souvent avec d’autres (statistiques, publicités). Ce n’est pas forcément mal, mais il est bon de savoir que les deux façons existent.</p>
{/snippet}

<Steps
  title="Comment marche ce site ?"
  steps={[
    { title: 'Le restaurant ou le pique-nique', body: twoWays },
    { title: 'Ce que ton navigateur a reçu', body: downloads },
    { title: 'Une page presque vide', body: emptyHtml },
    { title: 'Le code de cet écran', body: mirror },
    { title: 'Un vrai morceau du programme', body: realCode },
    { title: 'Traduit et compacté', body: compact },
    { title: 'Ensuite, plus un mot au serveur', body: silence },
    { title: 'Ton score reste chez toi', body: scores },
    { title: 'Et les cookies ?', body: cookies },
    { title: 'Le revers : tout est visible', body: visible },
    { title: 'À retenir', body: remember },
  ]}
  {onstart}
  {onback}
/>

<style>
  .pair, .words {
    margin: 0;
    padding-left: 1.25rem;
    display: grid;
    gap: 0.4rem;
  }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.4rem; }
  .note { color: var(--muted); margin: 0; }
</style>
