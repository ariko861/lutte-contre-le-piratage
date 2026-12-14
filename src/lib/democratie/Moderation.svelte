<script>
  // Jeu sans bonne réponse : la personne modère six cas difficiles.
  // Après chaque choix, les arguments des deux côtés et ce qui se fait en pratique.
  // À la fin, pas de score : un repère sur un axe, puis « qui devrait décider ? ».
  import { tick } from 'svelte'

  const options = [
    { level: 0, label: 'Laisser tel quel' },
    { level: 1, label: 'Ajouter une note de contexte' },
    { level: 2, label: 'Ne plus la recommander' },
    { level: 3, label: 'Supprimer' },
  ]

  const cases = [
    {
      title: 'Une fausse annonce, pour rire',
      text: 'Un compte humoristique publie un faux communiqué d’une ministre annonçant la suppression des vacances d’été. C’est très bien imité. Beaucoup le partagent en le croyant vrai.',
      keep: 'La satire est une vieille tradition démocratique : se moquer des puissants est un droit. Le compte est connu pour ça.',
      act: 'Une partie du public ne voit pas la blague et se trompe sur une décision publique.',
      practice: 'La plupart des plateformes autorisent la satire. Certaines demandent qu’elle soit signalée comme telle ; sur X, les « notes de la communauté », écrites par des utilisateurs, ajoutent souvent du contexte.',
    },
    {
      title: 'Un médecin et un remède miracle',
      text: 'Un vrai médecin affirme dans une vidéo qu’un traitement non reconnu guérit une maladie grave. Deux millions de vues. Les autorités de santé disent que ce n’est pas prouvé.',
      keep: 'Le consensus scientifique évolue, et il s’est parfois trompé. Qui décide de ce qui est vrai en médecine : une entreprise ?',
      act: 'Des malades pourraient renoncer à un traitement efficace. Le titre de médecin donne du poids à l’affirmation.',
      practice: 'Pendant le Covid, YouTube et Facebook ont retiré beaucoup de vidéos contredisant les autorités de santé, puis certaines règles ont été assouplies. En 2025, Meta a arrêté son programme de vérification des faits aux États-Unis.',
    },
    {
      title: 'Un chef d’État conteste une élection',
      text: 'Avant la fin du dépouillement, le président d’un pays affirme que l’élection est truquée, sans preuve, et appelle ses partisans à « se rassembler devant le Parlement ».',
      keep: 'C’est un élu, et ses électeurs ont le droit de savoir ce qu’il pense. Une entreprise privée qui fait taire un président, c’est un pouvoir énorme.',
      act: 'Un appel à se rassembler sur fond d’élection volée peut mener à la violence. Son audience est immense.',
      practice: 'Après l’assaut du Capitole, en janvier 2021, Twitter et Facebook ont suspendu le compte de Donald Trump. Le « conseil de surveillance » de Meta a validé la suspension, mais critiqué sa durée illimitée. Elon Musk a rétabli le compte sur Twitter en 2022.',
    },
    {
      title: 'Une vidéo d’intervention policière',
      text: 'Un passant filme une arrestation très violente. Les images sont choquantes. La police dit que la vidéo est coupée et ne montre pas ce qui s’est passé avant.',
      keep: 'Filmer la police est un moyen de contrôler le pouvoir. Ces vidéos ont parfois révélé de graves abus.',
      act: 'Les images sont violentes, la personne arrêtée est reconnaissable, et le contexte manque peut-être.',
      practice: 'Les plateformes laissent en général ce genre de vidéo au nom de l’intérêt public, avec un avertissement « contenu choquant ». En 2020, la vidéo de l’arrestation de George Floyd a déclenché un mouvement mondial.',
    },
    {
      title: 'Une rumeur dans le groupe du quartier',
      text: 'Dans un groupe de messagerie du quartier, on partage : « Une camionnette blanche enlève des enfants près de l’école ! » Aucune plainte n’a été déposée.',
      keep: 'C’est une conversation entre voisins. Faut-il qu’une entreprise lise et filtre nos discussions privées ?',
      act: 'Ce type de rumeur revient régulièrement et a déjà mené à des agressions de personnes innocentes.',
      practice: 'Sur WhatsApp, les messages sont chiffrés : l’entreprise ne peut pas les lire. Après des lynchages en Inde liés à des rumeurs (2018), elle a plutôt limité le nombre de transferts d’un même message.',
    },
    {
      title: 'Une vidéo truquée avant le vote',
      text: 'Deux jours avant une élection, une vidéo montre une candidate qui semble avouer un pot-de-vin. C’est un deepfake (une vidéo fabriquée par IA). Une petite mention « parodie » apparaît à la fin.',
      keep: 'Elle se dit parodie. Et retirer un contenu politique en pleine campagne, c’est aussi peser sur l’élection.',
      act: 'À deux jours du vote, le démenti n’aura pas le temps de circuler. La plupart des gens ne verront jamais la mention.',
      practice: 'En 2023, en Slovaquie, un faux enregistrement audio d’un candidat a circulé deux jours avant le scrutin. En Europe, le règlement sur l’IA oblige à signaler clairement les deepfakes, mais pour une parodie évidente, une mention discrète suffit : toute la question est de savoir si celle-ci en est une. Le DSA demande aussi aux grandes plateformes de limiter les risques pour les élections.',
    },
  ]

  const deciders = [
    {
      who: 'L’entreprise',
      plus: 'Elle connaît sa plateforme et peut agir vite, à grande échelle.',
      minus: 'Ses règles changent avec ses propriétaires et ses intérêts. Personne ne l’a élue.',
    },
    {
      who: 'L’État, par la loi',
      plus: 'Les règles sont votées, publiques, et les mêmes pour tous.',
      minus: 'Un gouvernement peut s’en servir pour faire taire ses opposants. Et une loi s’arrête à la frontière.',
    },
    {
      who: 'Un juge',
      plus: 'Indépendant, il écoute les deux côtés et motive sa décision.',
      minus: 'C’est lent : des mois, alors qu’une rumeur fait le tour du pays en une heure.',
    },
    {
      who: 'Les utilisateurs',
      plus: 'Comme les notes de la communauté ou les modérateurs bénévoles de Wikipédia : plus démocratique.',
      minus: 'La majorité peut se tromper, ou un groupe organisé peut en prendre le contrôle.',
    },
  ]

  let i = $state(0)
  let picks = $state([])
  let decider = $state(null)
  let box

  let current = $derived(cases[i])
  let picked = $derived(picks[i])
  let finished = $derived(i === cases.length)
  let average = $derived(picks.reduce((s, p) => s + p, 0) / cases.length)

  async function next() {
    i += 1
    await tick()
    box.querySelector('h4')?.focus({ preventScroll: true })
  }

  function restart() {
    i = 0
    picks = []
    decider = null
  }

  function leaning(avg) {
    if (avg < 0.75) return 'Tu laisses beaucoup passer : pour toi, la liberté d’expression passe d’abord, et c’est au public de juger.'
    if (avg < 1.5) return 'Tu préfères ajouter du contexte plutôt que retirer : informer sans faire taire.'
    if (avg < 2.25) return 'Tu limites la diffusion de ce qui peut faire du tort, sans forcément supprimer.'
    return 'Tu interviens fermement : pour toi, protéger les gens et le débat passe d’abord.'
  }
</script>

<div class="game" bind:this={box}>
  {#if !finished}
    <p class="count">Cas {i + 1} sur {cases.length}</p>
    <h4 tabindex="-1">{current.title}</h4>
    <p class="case">{current.text}</p>

    <div class="options" role="group" aria-label="Ta décision">
      {#each options as o}
        <button
          class="btn"
          class:ghost={picked !== o.level}
          aria-pressed={picked === o.level}
          disabled={picked !== undefined}
          onclick={() => (picks[i] = o.level)}>{o.label}</button>
      {/each}
    </div>

    {#if picked !== undefined}
      <div class="debate" aria-live="polite">
        <p><strong>Pour laisser :</strong> {current.keep}</p>
        <p><strong>Pour intervenir :</strong> {current.act}</p>
        <p class="practice"><strong>En pratique :</strong> {current.practice}</p>
      </div>
      <div class="actions">
        <button class="btn" onclick={next}>{i === cases.length - 1 ? 'Voir mon bilan' : 'Cas suivant →'}</button>
      </div>
    {/if}
  {:else}
    <h4 tabindex="-1">Ton bilan</h4>
    <div class="axis" aria-hidden="true">
      <span class="end">Laisser parler</span>
      <div class="bar"><span class="dot" style:left="{(average / 3) * 100}%"></span></div>
      <span class="end">Protéger</span>
    </div>
    <p>{leaning(average)}</p>
    <p class="note">Aucune de ces positions n’est « la bonne ». Trop peu de modération laisse passer le harcèlement et la manipulation ; trop de modération donne un énorme pouvoir à celui qui décide, et il peut se tromper ou en abuser. Et les vraies plateformes, elles, tranchent des millions de cas par jour, le plus souvent avec des programmes automatiques.</p>

    <p class="prompt">Et selon toi, qui devrait trancher ?</p>
    <div class="options" role="group" aria-label="Qui devrait décider">
      {#each deciders as d}
        <button class="btn" class:ghost={decider !== d} aria-pressed={decider === d} onclick={() => (decider = d)}>{d.who}</button>
      {/each}
    </div>
    {#if decider}
      <div class="debate" aria-live="polite">
        <p><strong>Pour :</strong> {decider.plus}</p>
        <p><strong>Contre :</strong> {decider.minus}</p>
        <p class="practice">En Europe, le DSA mélange un peu tout : les plateformes décident d’abord, mais doivent expliquer leurs décisions, offrir un recours, et l’État peut les contrôler et les sanctionner.</p>
      </div>
    {/if}

    <div class="actions">
      <button class="btn ghost" onclick={restart}>Recommencer</button>
    </div>
  {/if}
</div>

<style>
  .game {
    display: grid;
    gap: 0.75rem;
    padding: 1rem 1.25rem;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius);
  }
  .count { margin: 0; font-size: 0.9rem; color: var(--muted); }
  h4 { margin: 0; font-size: 1.1rem; }
  h4:focus { outline: none; }
  .case { margin: 0; }
  .options { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .options .btn { padding: 0.45rem 0.9rem; font-size: 0.95rem; }
  .options .btn:disabled { cursor: default; }
  .options .btn.ghost:disabled { opacity: 0.6; }
  .debate {
    display: grid;
    gap: 0.4rem;
    padding: 0.75rem 1rem;
    border-radius: var(--radius-sm);
    background: var(--accent-soft);
  }
  .debate p { margin: 0; }
  .practice { color: var(--muted); }
  .note { color: var(--muted); margin: 0; }
  .prompt { margin: 0.5rem 0 0; }
  .axis {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 0.9rem;
  }
  .end { color: var(--muted); white-space: nowrap; }
  .bar {
    position: relative;
    flex: 1;
    height: 6px;
    border-radius: 999px;
    background: var(--line);
  }
  .dot {
    position: absolute;
    top: 50%;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--accent);
    transform: translate(-50%, -50%);
  }
  .actions { margin: 0; }
</style>
