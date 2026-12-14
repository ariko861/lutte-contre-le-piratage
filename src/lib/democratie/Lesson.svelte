<script>
  // Leçon : ce que le numérique change à la démocratie, présenté comme un débat.
  // Chaque thèse est accompagnée de ce qui la conteste ; on distingue ce que
  // mesurent les études de ce qui relève de choix de valeurs.
  // Sources principales : D. Cardon, La démocratie Internet (2010) ; E. Pariser, The Filter Bubble (2011) ;
  // A. Bruns, Are Filter Bubbles Real? (2019) ; Guess, Nyhan et al., Science et Nature (juillet 2023) ;
  // Y. Benkler et al., Network Propaganda (2018) ; H. Mercier, Not Born Yesterday (2020) ;
  // G. Bronner, La démocratie des crédules (2013) et Apocalypse cognitive (2021) ; Z. Tufekci, Twitter and Tear Gas (2017) ;
  // S. Zuboff, L'âge du capitalisme de surveillance (2019) ; T. Hwang, Subprime Attention Crisis (2020) ;
  // A. Rouvroy et T. Berns, « Gouvernementalité algorithmique et perspectives d'émancipation », Réseaux (2013) ;
  // A. Mhalla, Technopolitique (2024) ; L. Lessig, Code and Other Laws of Cyberspace (1999) ;
  // E. Morozov, Pour tout résoudre, cliquez ici (2014) ; Cour constitutionnelle de Roumanie, 6 décembre 2024.
  import Steps from '../Steps.svelte'
  import Feed from './Feed.svelte'
  import Moderation from './Moderation.svelte'

  let { onstart, onback } = $props()

  const books = [
    { who: 'Dominique Cardon', what: 'La démocratie Internet', year: 2010, why: 'les promesses et les limites de la parole en ligne' },
    { who: 'Zeynep Tufekci', what: 'Twitter and Tear Gas', year: 2017, why: 'les mouvements sociaux à l’ère des réseaux (en anglais)' },
    { who: 'Shoshana Zuboff', what: 'L’âge du capitalisme de surveillance', year: 2020, why: 'le modèle économique des géants du numérique' },
    { who: 'Asma Mhalla', what: 'Technopolitique', year: 2024, why: 'les géants de la tech comme acteurs politiques' },
    { who: 'Hugo Mercier', what: 'Not Born Yesterday', year: 2020, why: 'pourquoi nous sommes moins crédules qu’on le croit (en anglais)' },
    { who: 'Gérald Bronner', what: 'Apocalypse cognitive', year: 2021, why: 'nos biais face au flot d’informations' },
  ]
</script>

{#snippet intro()}
  <p>Une démocratie, ce n’est pas seulement voter. C’est aussi <strong>s’informer</strong>, <strong>débattre</strong>, <strong>s’organiser</strong> et <strong>contrôler</strong> ceux qui ont le pouvoir. Le numérique touche à chacune de ces choses.</p>
  <p>Mais l’effet est-il bon ou mauvais ? Là-dessus, les chercheurs ne sont pas d’accord. Cette leçon te présente leurs idées, et ce qui les contredit. Tu verras deux étiquettes :</p>
  <ul class="list">
    <li><span class="tag">🔬 Ce que disent les études</span> : des faits qu’on peut mesurer, même si les mesures sont parfois discutées.</li>
    <li><span class="tag">⚖️ Question de valeurs</span> : là, il n’y a pas de bonne réponse, seulement des choix.</li>
  </ul>
{/snippet}

{#snippet voice()}
  <p>Avant internet, pour parler à des milliers de personnes, il fallait passer par un journal, une radio, une télévision ou un parti. Des « gardiens » choisissaient qui avait la parole.</p>
  <p>Avec les blogs, les forums puis les réseaux sociaux, <strong>n’importe qui peut publier</strong>. Des voix qu’on n’entendait jamais ont trouvé un public.</p>
  <p class="author">📚 <strong>Dominique Cardon</strong>, sociologue, <em>La démocratie Internet</em> (2010) : internet a élargi l’espace du débat public bien au-delà des professionnels de la parole.</p>
  <p>Mais il ajoute une limite : tout le monde peut parler, pas tout le monde est <strong>entendu</strong>. Quand chacun publie, ce qui devient rare, c’est l’attention. Et qui la distribue ?</p>
{/snippet}

{#snippet feed()}
  <p>Sur un réseau social, tu ne vois pas tout : une <strong>règle de tri</strong> (un algorithme) choisit ce qui passe en premier. Essaie trois règles sur les mêmes publications :</p>
  <Feed />
  <p class="tag-line"><span class="tag">⚖️ Question de valeurs</span></p>
  <p>Aucune règle n’est neutre. Pourtant, ce choix est fait par une entreprise, selon ses intérêts, et personne ne l’a voté. Le juriste <strong>Lawrence Lessig</strong> le résumait dès 1999 : <em>« Code is law »</em>, le code d’un logiciel fait la loi, comme un règlement.</p>
  <p class="note">En Europe, le DSA (le règlement sur les services numériques) oblige les très grandes plateformes à proposer au moins un fil qui ne repose pas sur ton profil.</p>
{/snippet}

{#snippet bubble()}
  <p>En 2011, <strong>Eli Pariser</strong> lance une idée qui a fait le tour du monde : la <strong>bulle de filtre</strong>. En nous montrant ce qui nous plaît, les algorithmes nous enfermeraient avec des gens qui pensent comme nous. Chaque camp vivrait dans sa bulle, sans plus jamais croiser d’avis contraire.</p>
  <p>C’est comme si ton marchand de journaux ne te tendait plus que le journal qui confirme tes opinions, sans que tu le saches.</p>
  <p>L’idée est intuitive. Mais est-elle exacte ? Elle a été vérifiée.</p>
{/snippet}

{#snippet studies()}
  <p class="tag-line"><span class="tag">🔬 Ce que disent les études</span></p>
  <p>Les résultats sont plus nuancés que l’idée de départ :</p>
  <ul class="list">
    <li>La plupart des gens croisent <strong>plus d’avis différents</strong> en ligne qu’on ne le pense, ne serait-ce que par leur famille ou leurs collègues. Le chercheur <strong>Axel Bruns</strong> (<em>Are Filter Bubbles Real?</em>, 2019) parle d’un mythe en grande partie.</li>
    <li>En 2020, des chercheurs ont pu modifier pendant trois mois le fil Facebook ou Instagram de milliers d’Américains volontaires, par exemple en le passant en ordre chronologique. Leurs opinions politiques n’ont <strong>pas changé de façon mesurable</strong> (revues <em>Science</em> et <em>Nature</em>, 2023).</li>
    <li>Ceux qui s’enferment vraiment sont surtout ceux qui <strong>cherchent</strong> à s’enfermer : une minorité très engagée.</li>
  </ul>
  <p class="note">Limites : trois mois, c’est court, et ces études portent surtout sur les États-Unis. L’effet à long terme reste débattu.</p>
{/snippet}

{#snippet credulous()}
  <p>Derrière les bulles, il y a une autre question : sommes-nous faciles à manipuler ?</p>
  <p class="author">📚 <strong>Hugo Mercier</strong>, chercheur en sciences cognitives, <em>Not Born Yesterday</em> (2020, non traduit) : nous sommes plutôt méfiants. Nous jugeons <strong>qui parle</strong> (est-il compétent ? a-t-il intérêt à me tromper ?) et <strong>ce qu’il dit</strong> (est-ce cohérent avec ce que je sais ?). C’est pourquoi la propagande et les campagnes électorales changent rarement les opinions. Et beaucoup de fausses informations sont partagées sans qu’on y croie vraiment : pour amuser, pour montrer de quel côté on est, ou parce qu’y croire ne coûte rien.</p>
  <p class="author">📚 <strong>Gérald Bronner</strong>, sociologue, <em>La démocratie des crédules</em> (2013) et <em>Apocalypse cognitive</em> (2021) : sur internet, n’importe qui peut proposer son explication du monde, et les plus motivés (souvent les plus convaincus) publient bien plus que les sceptiques. Sur certains sujets, ce sont donc eux qu’on trouve en premier. Or notre cerveau est attiré par ce qui fait peur, ce qui scandalise, ce qui confirme. Ces biais sont anciens, mais des plateformes qui vivent de notre attention les exploitent comme jamais.</p>
  <p class="note">On reproche parfois à Bronner d’expliquer les croyances surtout par nos biais, et pas assez par des causes sociales, comme la méfiance envers des institutions qui ont parfois menti.</p>
  <p>Une troisième piste vient de <strong>Yochai Benkler</strong> et ses collègues (<em>Network Propaganda</em>, 2018) : aux États-Unis, un ensemble de médias très partisans, autour de la chaîne Fox News, a pesé plus lourd que les réseaux sociaux ou les trolls russes.</p>
{/snippet}

{#snippet movement()}
  <p>En 2011, pendant les <strong>printemps arabes</strong>, les réseaux sociaux ont aidé à rassembler des foules immenses, en Tunisie ou sur la place Tahrir, en Égypte.</p>
  <p class="author">📚 <strong>Zeynep Tufekci</strong>, sociologue turco-américaine, a enquêté sur le terrain, en Égypte puis en Turquie. Dans <em>Twitter and Tear Gas</em> (« Twitter et gaz lacrymogène », 2017), elle observe un paradoxe.</p>
  <p>Avant, organiser une grande manifestation demandait des mois de travail : réunions, tracts, réseaux de bénévoles. En faisant ce travail, un mouvement apprenait à décider ensemble, à négocier, à tenir dans la durée. Avec les réseaux, on rassemble des milliers de personnes <strong>en quelques jours</strong>, mais sans avoir construit ces capacités.</p>
  <p>Résultat : des mouvements spectaculaires, mais souvent fragiles quand il faut ensuite s’accorder sur des demandes ou peser sur une élection.</p>
{/snippet}

{#snippet noise()}
  <p>Tufekci montre aussi que la <strong>censure</strong> a changé. Bloquer un site ou couper internet, cela existe toujours. Mais il y a plus discret :</p>
  <ul class="list">
    <li><strong>Noyer</strong> une information sous un flot de messages, de faux comptes et de sujets qui détournent l’attention ;</li>
    <li><strong>Semer le doute</strong> : non pas convaincre d’un mensonge, mais faire croire que tout se vaut, que rien n’est sûr ;</li>
    <li><strong>Harceler</strong> les journalistes et militants jusqu’à ce qu’ils se taisent.</li>
  </ul>
  <p>Pas besoin de cacher la vérité si plus personne ne sait où la trouver. Plusieurs États ont organisé ce genre de campagnes, comme l’« usine à trolls » russe (Internet Research Agency), étudiée en détail par le Sénat américain.</p>
{/snippet}

{#snippet surveillance()}
  <p class="author">📚 <strong>Shoshana Zuboff</strong>, professeure à Harvard, <em>L’âge du capitalisme de surveillance</em> (2019, traduit en 2020) : les géants du numérique ne se contentent pas de récolter nos données pour la publicité (voir le module « Le gratuit »). Ils cherchent à <strong>prédire</strong> nos comportements, puis à les <strong>orienter</strong>. Pour elle, c’est une menace pour notre libre arbitre, donc pour la démocratie.</p>
  <p class="author">📚 <strong>Antoinette Rouvroy</strong>, juriste et philosophe à l’Université de Namur, parle avec le philosophe Thomas Berns de « gouvernementalité algorithmique » : on ne nous convainc plus avec des arguments qu’on pourrait discuter, on ajuste ce qui nous entoure pour orienter nos choix, sans débat.</p>
  <p>Une autre lecture : pour le chercheur <strong>Tim Hwang</strong>, passé par Google (<em>Subprime Attention Crisis</em>, 2020), la publicité ciblée marche bien moins qu’on ne le dit. Beaucoup d’annonces ne sont jamais vraiment regardées, les mesures d’audience sont gonflées et la fraude est massive. Pour lui, la valeur de cette publicité est surestimée, comme une bulle financière. Le pouvoir de prédire et d’orienter nos comportements serait donc moins grand que ce que ces entreprises promettent.</p>
{/snippet}

{#snippet technopolitics()}
  <p class="author">📚 <strong>Asma Mhalla</strong>, politologue, <em>Technopolitique</em> (2024) : les géants de la tech ne sont plus de simples entreprises. Ils sont devenus des <strong>acteurs politiques</strong> et géopolitiques, presque des États.</p>
  <ul class="list">
    <li>Ils possèdent des infrastructures essentielles : satellites, câbles, nuage informatique, IA.</li>
    <li>Ils s’allient aux États, en particulier les États-Unis et la Chine, qui s’affrontent aussi sur le terrain technologique.</li>
    <li>Leurs dirigeants interviennent directement en politique. Un exemple, postérieur au livre : Elon Musk rachète Twitter en 2022, en change les règles, s’engage dans la campagne présidentielle américaine de 2024, puis pilote en 2025 une mission du gouvernement chargée de couper dans les dépenses publiques.</li>
  </ul>
  <p>Elle parle de « guerre cognitive » : nos esprits et notre attention sont devenus un champ de bataille, et chacun de nous, en partageant, y participe sans le savoir.</p>
  <p class="note">Son vocabulaire guerrier est volontairement fort. D’autres chercheurs préfèrent parler d’influence plutôt que de guerre, et rappellent qu’on reste capables de résister.</p>
{/snippet}

{#snippet elections()}
  <p class="tag-line"><span class="tag">🔬 Ce que disent les études</span></p>
  <p>Deux affaires reviennent souvent :</p>
  <ul class="list">
    <li><strong>Cambridge Analytica (2018)</strong> : les données de jusqu’à 87 millions d’utilisateurs de Facebook ont servi à cibler des messages politiques. Le scandale est réel. Mais l’efficacité de ce ciblage « psychologique » est très discutée : beaucoup de chercheurs pensent qu’elle a été exagérée, notamment par l’entreprise elle-même, qui vendait ses services.</li>
    <li><strong>Roumanie (2024)</strong> : un candidat peu connu arrive en tête du premier tour de la présidentielle, après une campagne massive sur TikTok. La Cour constitutionnelle <strong>annule l’élection</strong>, en s’appuyant sur des rapports des services de renseignement qui évoquent une ingérence étrangère. Annuler une élection à cause d’une campagne en ligne : une première en Europe, saluée par les uns comme une protection de la démocratie, critiquée par d’autres comme une décision prise sans que toutes les preuves soient rendues publiques.</li>
  </ul>
{/snippet}

{#snippet participation()}
  <p>Le numérique peut aussi servir le débat démocratique :</p>
  <ul class="list">
    <li><strong>À Taïwan</strong>, l’ancienne ministre du Numérique <strong>Audrey Tang</strong> a utilisé des plateformes de consultation qui mettent en avant les propositions qui <strong>rassemblent</strong> les différents camps, au lieu de celles qui divisent.</li>
    <li><strong>À Barcelone</strong>, le logiciel libre <strong>Decidim</strong> permet aux habitants de proposer et voter des projets. Il est aujourd’hui utilisé par des centaines de villes et d’institutions.</li>
    <li><strong>En Belgique</strong>, à Gand, les habitants ont proposé puis voté en ligne des projets pour leur ville (le <em>Burgerbudget</em>). Le district d’Anvers confie chaque année plus de 2 millions d’euros aux idées de ses habitants (la <em>Burgerbegroting</em>). Et l’entreprise bruxelloise Go Vocal (ex-CitizenLab) fournit ce genre de plateformes à des centaines d’administrations.</li>
    <li>La participation ne passe pas que par un écran : depuis 2021, des <strong>commissions délibératives</strong> du Parlement bruxellois réunissent des citoyens tirés au sort et des députés ; en Communauté germanophone, un <strong>conseil citoyen</strong> tiré au sort siège en permanence depuis 2019.</li>
  </ul>
  <p class="author">📚 Mais <strong>Evgeny Morozov</strong>, chercheur et essayiste, met en garde contre le « solutionnisme » (<em>Pour tout résoudre, cliquez ici</em>, 2014) : croire qu’une application peut régler un problème politique. Un outil de vote en ligne ne remplace ni le débat, ni la confiance, ni ceux qui ne sont pas connectés.</p>
{/snippet}

{#snippet game()}
  <p>À ton tour. Tu modères un grand réseau social. Voici six cas réels ou inspirés de faits réels. Pour chacun, décide. <strong>Il n’y a pas de bonne réponse</strong> : après ton choix, tu verras les arguments des deux côtés et ce qui se fait en pratique.</p>
  <Moderation />
{/snippet}

{#snippet remember()}
  <div class="rule">
    <ul>
      <li>Le numérique a donné la parole à beaucoup plus de monde, mais <strong>l’attention</strong> est distribuée par des algorithmes choisis par des entreprises.</li>
      <li>Les effets souvent annoncés (bulles, manipulation de masse) sont <strong>réels mais plus faibles</strong> qu’on le dit, selon les études actuelles. Le débat continue.</li>
      <li>Le vrai enjeu est peut-être le <strong>pouvoir</strong> : qui fixe les règles du débat public, et qui peut les contester ?</li>
    </ul>
  </div>
  <p>Ce que tu peux faire : varier tes sources d’information, essayer le fil « non personnalisé » de tes applis, ralentir avant de partager ce qui te met en colère, et participer aux consultations de ta commune.</p>
{/snippet}

{#snippet more()}
  <p>Pour creuser, quelques livres, tous accessibles sans formation technique :</p>
  <ul class="list">
    {#each books as b}<li><strong>{b.who}</strong>, <em>{b.what}</em> ({b.year}) : {b.why}.</li>{/each}
  </ul>
  <p class="note">Ces auteurs ne sont pas d’accord entre eux. C’est voulu : lire ceux qui pensent autrement, c’est déjà sortir de sa bulle.</p>
{/snippet}

<Steps
  title="Démocratie et numérique"
  steps={[
    { title: 'Un débat, pas une leçon', body: intro },
    { title: 'Tout le monde peut parler', body: voice },
    { title: 'Qui choisit ce que tu vois ?', body: feed },
    { title: 'Enfermé·e dans une bulle ?', body: bubble },
    { title: 'Ce qu’en disent les études', body: studies },
    { title: 'Sommes-nous crédules ?', body: credulous },
    { title: 'Se mobiliser en un clic', body: movement },
    { title: 'Censurer par le bruit', body: noise },
    { title: 'Prédire et orienter', body: surveillance },
    { title: 'Les géants de la tech, acteurs politiques', body: technopolitics },
    { title: 'Les élections', body: elections },
    { title: 'Le numérique au service du débat ?', body: participation },
    { title: 'Jeu : tu es modérateur·rice', body: game },
    { title: 'À retenir', body: remember },
    { title: 'Pour aller plus loin', body: more },
  ]}
  {onstart}
  {onback}
/>

<style>
  .list {
    margin: 0;
    padding-left: 1.25rem;
    display: grid;
    gap: 0.4rem;
  }
  .author {
    margin: 0;
    padding: 0.6rem 0.9rem;
    border-left: 4px solid var(--accent);
    border-radius: var(--radius-sm);
    background: var(--bg);
  }
  .tag {
    display: inline-block;
    padding: 0.1rem 0.6rem;
    border: 1px solid var(--line-strong);
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 600;
    white-space: nowrap;
  }
  .tag-line { margin: 0; }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.4rem; }
  .note { color: var(--muted); margin: 0; }
</style>
