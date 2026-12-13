<script>
  // Leçon : les briques communes à tous les langages (variables, SI, ET / OU / NON, boucles),
  // en pseudo-code, avant de parler des failles.
  import Steps from '../Steps.svelte'
  import Code from './Code.svelte'
  import Condition from './Condition.svelte'
  import Loop from './Loop.svelte'
  import Languages from './Languages.svelte'

  let { onstart, onback } = $props()

  const loops = [
    {
      title: 'RÉPÉTER … FOIS',
      text: 'un nombre de fois connu d’avance.',
      code: 'RÉPÉTER 3 FOIS\n    faire sonner le réveil\nFIN RÉPÉTER',
    },
    {
      title: 'TANT QUE',
      text: 'tant qu’une condition reste vraie.',
      code: 'TANT QUE mot de passe faux\n    redemander le mot de passe\nFIN TANT QUE',
    },
    {
      title: 'POUR CHAQUE',
      text: 'une fois pour chaque élément d’une liste.',
      code: 'POUR CHAQUE contact DANS la liste\n    envoyer "Bonne année !"\nFIN POUR',
    },
  ]

  const languages = [
    { name: 'Python', text: 'simple à lire, très utilisé pour l’IA, l’analyse de données et l’automatisation.' },
    { name: 'JavaScript', text: 'fait réagir les pages web. Il tourne dans ton navigateur, sur presque tous les sites.' },
    { name: 'Java et Kotlin', text: 'les applis Android, et beaucoup de gros logiciels d’entreprises et de banques.' },
    { name: 'Swift', text: 'les applis pour iPhone et Mac.' },
    { name: 'C et C++', text: 'au cœur de Windows, Linux, des jeux vidéo et des objets connectés. Très rapides, mais exigeants.' },
    { name: 'C#', text: 'des jeux vidéo et des logiciels pour Windows.' },
    { name: 'PHP', text: 'derrière beaucoup de sites web, dont ceux faits avec WordPress.' },
    { name: 'SQL', text: 'un langage à part, pour interroger une base de données : « donne-moi tous les clients de Namur ».' },
  ]
</script>

{#snippet recipe()}
  <p>Ton téléphone, ta banque en ligne, le feu rouge du carrefour : tous suivent un <strong>programme</strong>, une liste d’instructions écrite par des humains. Comme une recette de cuisine, l’ordinateur la suit <strong>dans l’ordre</strong>, une ligne après l’autre.</p>
  <Code code={'afficher "Bonjour !"\nattendre 2 secondes\nafficher "Ton solde :"\nafficher le solde'} />
  <p>La grande différence avec un cuisinier : l’ordinateur ne réfléchit pas. Il exécute <strong>à la lettre</strong>, très vite, sans jamais deviner ce que tu voulais dire.</p>
  <p class="note">On écrit ici en <strong>pseudo-code</strong> : du « faux code » en français, que tout le monde peut lire. Les vrais langages de programmation disent la même chose avec d’autres mots, on le verra à la fin.</p>
{/snippet}

{#snippet variables()}
  <p>Un programme doit retenir des informations : ton prénom, le solde de ton compte, le nombre d’essais… Il les range dans des <strong>variables</strong>. Imagine une boîte avec une étiquette : l’étiquette est le nom de la variable, le contenu est sa valeur.</p>
  <Code code={'prénom ← "Léa"\nsolde ← 250\nsolde ← solde - 40'} />
  <p>La flèche <code>←</code> se lit « reçoit » : la boîte <code>prénom</code> reçoit le texte « Léa ». La dernière ligne prend ce qu’il y a dans <code>solde</code> (250), retire 40, et range le résultat dans la même boîte. <code>solde</code> vaut maintenant <strong>210</strong> : l’ancienne valeur est remplacée.</p>
  <p class="note">Le texte s’écrit entre guillemets, pour ne pas le confondre avec un nom de variable. Les nombres s’écrivent tels quels.</p>
{/snippet}

{#snippet condition()}
  <p>Un programme qui fait toujours la même chose ne sert pas à grand-chose. Avec <strong>SI</strong>, il choisit quoi faire selon la situation : SI la condition est vraie, il fait une chose ; SINON, il en fait une autre.</p>
  <Condition conds={[{ t: 'mot de passe correct' }]} yes="ouvrir le compte" no={'afficher "Erreur"'} />
  <p>Le programme vérifie la condition, puis exécute <strong>une seule</strong> des deux branches. Les lignes décalées vers la droite sont celles qui « appartiennent » au SI ou au SINON.</p>
  <p class="note">Une condition est une question à laquelle on répond par <strong>vrai</strong> ou <strong>faux</strong>. On y compare souvent des valeurs : <code>âge ≥ 18</code>, <code>solde &lt; 0</code>, <code>essais = 3</code>.</p>
{/snippet}

{#snippet logic()}
  <p>Souvent, une condition ne suffit pas. Ta banque te demande ton mot de passe <strong>et</strong> une confirmation dans son appli ou par SMS : c’est la double vérification. Essaie les deux mots :</p>
  <Condition
    conds={[
      { t: 'mot de passe correct', short: 'Mot de passe' },
      { t: 'code SMS correct', short: 'Code SMS' },
    ]}
    ops={['ET', 'OU']}
    yes="ouvrir le compte"
    no="refuser l’accès"
  />
  <ul class="words">
    <li><strong>ET</strong> : vrai seulement si <strong>les deux</strong> conditions sont vraies.</li>
    <li><strong>OU</strong> : vrai dès qu’<strong>au moins une</strong> est vraie.</li>
    <li><strong>NON</strong> : inverse une condition. <code>SI NON connecté ALORS afficher la page de connexion</code></li>
  </ul>
  <p class="note">Avec OU, un pirate qui a volé seulement ton mot de passe entre quand même. Un seul mot de travers, et la protection ne sert plus à rien.</p>
{/snippet}

{#snippet loopKinds()}
  <p>Une <strong>boucle</strong> fait répéter des instructions. C’est là que l’ordinateur est imbattable : il recommence des millions de fois sans se lasser. Il en existe trois grandes sortes :</p>
  <ul class="loops">
    {#each loops as l}
      <li>
        <p><strong>{l.title}</strong> : {l.text}</p>
        <Code code={l.code} />
      </li>
    {/each}
  </ul>
  <p class="note">Si la condition d’un TANT QUE ne devient jamais fausse, la boucle tourne sans fin : c’est une <strong>boucle infinie</strong>. C’est une des raisons pour lesquelles une appli peut se figer.</p>
{/snippet}

{#snippet loopRun()}
  <p>Voici un petit filtre qui range les messages suspects. Il réunit tout ce qu’on a vu : une variable, une boucle, un SI et un ET. Fais-le avancer pas à pas :</p>
  <Loop />
  <p>Le code fait 8 lignes, qu’il y ait 5 messages ou 50 000 : c’est la boucle qui s’occupe de répéter.</p>
{/snippet}

{#snippet sameIdeas()}
  <p>Pour qu’un ordinateur exécute un programme, il faut l’écrire dans un <strong>langage de programmation</strong>, avec des règles d’écriture très strictes. Il en existe des centaines, mais presque tous reposent sur les mêmes briques. Voici le même programme écrit de quatre façons :</p>
  <Languages />
  <p>Les mots changent (<code>if</code> veut dire « si » en anglais, <code>else</code> « sinon »), la ponctuation aussi, mais la logique est la même. Quand on sait penser en pseudo-code, on s’y retrouve vite dans n’importe quel langage.</p>
{/snippet}

{#snippet known()}
  <p>Chaque langage a ses points forts. Les plus répandus :</p>
  <ul class="langs">
    {#each languages as l}
      <li><strong>{l.name}</strong> : {l.text}</li>
    {/each}
  </ul>
  <p class="note">Et le HTML ? Il décrit le contenu d’une page web (titres, paragraphes, images), mais il n’a ni conditions ni boucles : ce n’est pas vraiment un langage de programmation.</p>
{/snippet}

{#snippet remember()}
  <div class="rule">
    <ul>
      <li>Un programme est une suite d’instructions, exécutées <strong>dans l’ordre</strong> et <strong>à la lettre</strong>.</li>
      <li>Les <strong>variables</strong> retiennent des valeurs, <strong>SI</strong> choisit un chemin, <strong>ET</strong>, <strong>OU</strong> et <strong>NON</strong> combinent les conditions, les <strong>boucles</strong> répètent.</li>
      <li>Ces briques sont les mêmes dans presque tous les langages : seule l’écriture change.</li>
    </ul>
  </div>
  <p>L’ordinateur fait ce qui est écrit, pas ce que le programmeur voulait dire. Un OU à la place d’un ET, une condition oubliée, une boucle qui laisse essayer des mots de passe à l’infini : ces erreurs de logique peuvent devenir des <strong>failles</strong>, et ce sont elles que les pirates cherchent.</p>
  <p class="note">Pas besoin de savoir programmer pour te protéger. Mais tu sais maintenant à quoi servent les <strong>mises à jour de sécurité</strong> : elles corrigent ce genre d’erreurs. Installe-les sans tarder.</p>
{/snippet}

<Steps
  title="Les bases du code"
  steps={[
    { title: 'Un programme, c’est une recette', body: recipe },
    { title: 'Les variables : des boîtes avec une étiquette', body: variables },
    { title: 'SI : choisir un chemin', body: condition },
    { title: 'ET, OU, NON : combiner les conditions', body: logic },
    { title: 'Les boucles : répéter sans se lasser', body: loopKinds },
    { title: 'Une boucle au travail', body: loopRun },
    { title: 'Mêmes idées, langages différents', body: sameIdeas },
    { title: 'Les langages les plus connus', body: known },
    { title: 'À retenir', body: remember },
  ]}
  {onstart}
  {onback}
/>

<style>
  .words, .langs {
    margin: 0;
    padding-left: 1.25rem;
    display: grid;
    gap: 0.4rem;
  }
  .loops {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.9rem;
  }
  .loops p { margin: 0 0 0.35rem; }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.4rem; }
  .note { color: var(--muted); margin: 0; }
</style>
