<script>
  // Leçon : les pionniers de l'informatique, de la machine de Babbage à ARPANET.
  // Mêmes fiches que « Les figures du web libre », qui prend la suite avec le web.
  import Steps from '../Steps.svelte'
  import Portrait from '../figures/Portrait.svelte'

  let { onstart, onback } = $props()

  const timeline = [
    { year: '1843', what: 'Ada Lovelace publie ses notes sur la machine analytique' },
    { year: '1936', what: 'Alan Turing décrit la machine universelle' },
    { year: '1945', what: 'ENIAC, l’un des premiers ordinateurs électroniques' },
    { year: '1947', what: 'Le transistor' },
    { year: '1952', what: 'Grace Hopper et l’un des premiers compilateurs' },
    { year: '1968', what: 'Douglas Engelbart montre la souris' },
    { year: '1969', what: 'Apollo 11 se pose sur la Lune ; ARPANET envoie son premier message' },
    { year: '1983', what: 'Internet adopte TCP/IP' },
    { year: '1989', what: 'Le web (module « Les figures du web libre »)' },
  ]
</script>

{#snippet intro()}
  <p>Ton téléphone est un ordinateur des centaines de milliers de fois plus puissant que ceux qui ont envoyé des hommes sur la Lune. Il n’a pas été inventé d’un coup : il repose sur des idées vieilles de près de deux siècles.</p>
  <p>Voici quelques personnes qui ont posé ces fondations. Certaines sont célèbres, d’autres ont été longtemps oubliées.</p>
{/snippet}

{#snippet lovelace()}
  <Portrait
    name="Ada Lovelace"
    when="Royaume-Uni, 1815-1852"
    did="Le mathématicien Charles Babbage imagine une « machine analytique », mécanique, qu’on pourrait programmer avec des cartes perforées. Elle ne sera jamais construite. En 1843, Ada Lovelace publie des notes sur cette machine. Elle y décrit pas à pas un calcul que la machine pourrait faire, et surtout une idée nouvelle : la machine pourrait manipuler autre chose que des nombres, par exemple composer de la musique."
    owe="L’idée qu’un ordinateur traite des symboles, pas seulement des chiffres : du texte, des images, des sons. Un langage de programmation porte son nom, Ada."
    debate="On l’appelle souvent « la première programmeuse ». Les historiens discutent de la part exacte de son travail et de celui de Babbage dans ce premier « programme ». Mais sa vision de ce que pourrait devenir la machine est bien à elle."
  />
{/snippet}

{#snippet turing()}
  <Portrait
    name="Alan Turing"
    when="Royaume-Uni, 1912-1954"
    did="En 1936, à 23 ans, il imagine sur le papier une machine très simple qui lit et écrit des symboles sur un ruban, en suivant des instructions. Il montre qu’une seule machine de ce genre, « universelle », peut faire tout ce que font les autres : il suffit de lui donner le bon programme. Pendant la guerre, il joue un rôle clé pour casser Enigma (voir le module « Codes secrets »). En 1950, il se demande si une machine peut penser, et propose un test pour en juger."
    owe="L’idée même d’ordinateur : une seule machine qui change de rôle selon le programme. Ton téléphone est calculatrice, appareil photo et GPS parce qu’il est « universel »."
    debate="En 1952, il est condamné pour homosexualité, alors interdite au Royaume-Uni, et forcé de suivre un traitement hormonal. Il meurt en 1954, à 41 ans, empoisonné au cyanure. Il a été gracié à titre posthume en 2013 et figure depuis 2021 sur les billets de 50 livres."
  />
{/snippet}

{#snippet eniac()}
  <Portrait
    name="Les programmeuses de l’ENIAC"
    plural
    when="États-Unis, 1945-1946"
    did="L’ENIAC est l’un des premiers ordinateurs électroniques : 30 tonnes, près de 18 000 tubes, une salle entière. Pour le programmer, il faut rebrancher des câbles et régler des interrupteurs à la main. Ce travail est confié à six femmes, dont Jean Bartik, Betty Holberton et Kathleen Antonelli. Elles apprennent sans mode d’emploi, à partir des schémas de la machine."
    owe="Les premières méthodes pour programmer et chercher les erreurs dans un programme. Programmer était alors vu comme un travail de « petites mains », bien moins prestigieux que construire la machine."
    debate="Lors de la présentation de l’ENIAC à la presse en 1946, elles ne sont même pas présentées. Leur rôle n’a été vraiment reconnu qu’à partir des années 1980 et 1990, grâce au travail d’historiennes."
  />
{/snippet}

{#snippet transistor()}
  <p>Les premiers ordinateurs utilisaient des <strong>tubes</strong> : des sortes d’ampoules qui servaient d’interrupteurs. Ils chauffaient, consommaient énormément, et grillaient souvent.</p>
  <p>En 1947, des chercheurs américains inventent le <strong>transistor</strong> : un interrupteur minuscule, sans pièce mobile. À la fin des années 1950, on apprend à en graver plusieurs sur une seule <strong>puce</strong> de silicium. Depuis, leur nombre par puce a doublé environ tous les deux ans.</p>
  <ul class="list">
    <li>ENIAC (1945) : près de <strong>18 000</strong> tubes, 30 tonnes.</li>
    <li>Un smartphone récent : <strong>plus de 10 milliards</strong> de transistors, dans une puce plus petite qu’un ongle.</li>
  </ul>
  <p>Au fond, un ordinateur reste une immense quantité d’interrupteurs, allumés ou éteints : des 1 et des 0.</p>
{/snippet}

{#snippet hopper()}
  <Portrait
    name="Grace Hopper"
    when="États-Unis, 1906-1992"
    did="Mathématicienne et officière de la marine américaine, elle pense que les programmes devraient s’écrire avec des mots, pas avec des suites de chiffres. En 1952, elle crée l’un des premiers compilateurs : un programme qui traduit des instructions proches de l’anglais en langage machine. Ses idées mènent au COBOL, un langage encore utilisé par des banques et des administrations."
    owe="Les langages de programmation lisibles par des humains, comme ceux du module « Les bases du code »."
    debate="On lui attribue souvent l’invention du mot « bug », après la découverte en 1947 d’un papillon de nuit coincé dans un ordinateur. En réalité, le mot désignait déjà un défaut technique bien avant ; et c’est son équipe qui a trouvé l’insecte. Elle a surtout rendu l’histoire célèbre."
  />
{/snippet}

{#snippet hamilton()}
  <Portrait
    name="Margaret Hamilton"
    when="États-Unis, 1936-2026"
    did="Elle dirige au MIT l’équipe qui écrit le logiciel de guidage des missions Apollo. Le 20 juillet 1969, quelques minutes avant que le module lunaire se pose, l’ordinateur de bord est surchargé et déclenche des alarmes. Son logiciel avait été conçu pour ça : il abandonne les tâches secondaires et garde les plus importantes. L’alunissage continue."
    owe="L’idée qu’un logiciel doit prévoir les erreurs, y compris humaines, et se construire avec autant de rigueur qu’un pont. Elle est l’une des premières à parler de « génie logiciel »."
  />
{/snippet}

{#snippet engelbart()}
  <p>Dans les années 1960, un ordinateur se programme avec des cartes perforées ou des lignes de texte. Le 9 décembre 1968, l’Américain <strong>Douglas Engelbart</strong> fait une démonstration restée célèbre : il montre une <strong>souris</strong>, du texte qu’on modifie à l’écran, des liens qu’on clique et même une visioconférence.</p>
  <p>Ses idées sont reprises dans les années 1970 au centre de recherche de Xerox, puis popularisées par Apple avec le Macintosh (1984), et par Microsoft avec Windows. L’ordinateur sort des laboratoires et arrive dans les bureaux et les maisons.</p>
{/snippet}

{#snippet arpanet()}
  <p>En 1969, le ministère américain de la Défense finance <strong>ARPANET</strong>, un réseau qui relie quelques universités et centres de recherche. Le 29 octobre 1969, un étudiant tente d’envoyer le mot « LOGIN » d’un ordinateur à un autre. Le système plante après deux lettres : le premier message de l’histoire d’internet est « LO ».</p>
  <p>En 1974, <strong>Vint Cerf</strong> et <strong>Bob Kahn</strong> décrivent ce qui deviendra TCP/IP : des règles communes pour que des réseaux différents puissent se parler, en découpant les messages en petits paquets (voir le module « Comment fonctionne internet »). Le 1ᵉʳ janvier 1983, ARPANET adopte ces règles : c’est souvent considéré comme la naissance d’internet.</p>
  <p>Il manque encore une chose pour le grand public : le web. La suite dans le module « Les figures du web libre ».</p>
{/snippet}

{#snippet remember()}
  <ol class="timeline">
    {#each timeline as t}<li><strong>{t.year}</strong> {t.what}</li>{/each}
  </ol>
  <div class="rule">
    <ul>
      <li>Un ordinateur est une machine <strong>universelle</strong> : elle change de rôle selon son programme.</li>
      <li>Ces avancées sont le fruit de <strong>beaucoup de monde</strong>, pas de quelques génies isolés. Et une partie de ces personnes, souvent des femmes, ont longtemps été oubliées.</li>
    </ul>
  </div>
{/snippet}

<Steps
  title="Les pionniers de l’informatique"
  steps={[
    { title: 'Avant l’ordinateur', body: intro },
    { title: 'Une machine qui pourrait composer de la musique', body: lovelace },
    { title: 'La machine universelle', body: turing },
    { title: 'Les oubliées de l’ENIAC', body: eniac },
    { title: 'Des milliards d’interrupteurs', body: transistor },
    { title: 'Programmer avec des mots', body: hopper },
    { title: 'Le logiciel qui a posé Apollo 11', body: hamilton },
    { title: 'La souris et l’écran', body: engelbart },
    { title: 'Naissance d’internet', body: arpanet },
    { title: 'À retenir', body: remember },
  ]}
  {onstart}
  {onback}
/>

<style>
  .list, .timeline {
    margin: 0;
    padding-left: 1.25rem;
    display: grid;
    gap: 0.4rem;
  }
  .timeline { list-style: none; padding-left: 0; }
  .timeline strong { display: inline-block; min-width: 3.5rem; font-family: var(--mono); }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.4rem; }
</style>
