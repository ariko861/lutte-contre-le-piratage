<script>
  // Schéma : l'IA continue un texte en choisissant, à chaque fois, un mot probable.
  // Une question n'est qu'un début de texte : la réponse en est la suite probable.
  // Les pourcentages sont inventés pour l'exemple.
  const examples = [
    {
      label: '❓ Une question',
      start: 'Question : Quelle est la capitale de la Belgique ?\nRéponse :',
      turns: [
        [['La', 55], ['Bruxelles', 35], ['C’est', 9], ['Banane', 0]],
        [['capitale', 85], ['Belgique', 10], ['réponse', 4], ['girafe', 0]],
        [['est', 70], ['de', 25], ['belge', 4], ['pyjama', 0]],
        [['Bruxelles', 92], ['Anvers', 4], ['Namur', 3], ['Paris', 1]],
      ],
      end: 'Une réponse correcte, qui n’est rien d’autre que la suite la plus probable de la question.',
    },
    {
      label: '📦 Un message d’arnaque',
      start: 'Votre colis est',
      turns: [
        [['en', 45], ['bloqué', 30], ['arrivé', 20], ['violet', 0]],
        [['attente', 55], ['cours', 30], ['route', 14], ['pyjama', 0]],
        [['de', 70], ['depuis', 20], ['.', 9], ['girafe', 0]],
        [['paiement', 40], ['livraison', 35], ['confirmation', 20], ['pluie', 0]],
      ],
      end: 'Une phrase d’arnaque crédible et sans faute, produite en une fraction de seconde.',
    },
  ]

  let current = $state(0)
  let n = $state(0)
  let ex = $derived(examples[current])
  let words = $derived(ex.turns.slice(0, n).map((t) => t[0][0]))
  let done = $derived(n === ex.turns.length)

  function pick(i) {
    current = i
    n = 0
  }
</script>

<figure class="predict">
  <div class="tabs" role="group" aria-label="Choisis un exemple">
    {#each examples as e, i}
      <button class="tab" aria-pressed={i === current} onclick={() => pick(i)}>{e.label}</button>
    {/each}
  </div>

  <p class="sentence" aria-live="polite">
    {ex.start}{#each words as w}{' '}<strong>{w}</strong>{/each}{#if !done}{' '}<span class="caret">…</span>{/if}
  </p>

  {#if !done}
    <p class="ask">Quel mot vient ensuite ? D’après tout le texte au-dessus, et tout ce qu’elle a lu, l’IA estime :</p>
    <ul class="bars">
      {#each ex.turns[n] as [w, p]}
        <li>
          <span class="word">{w}</span>
          <span class="bar"><span style:width="{p}%"></span></span>
          <span class="pct">{p ? `${p} %` : '≈ 0 %'}</span>
        </li>
      {/each}
    </ul>
    <button class="btn" onclick={() => n++}>Ajouter le mot le plus probable</button>
  {:else}
    <p class="ask">{ex.end}</p>
    <button class="btn ghost" onclick={() => (n = 0)}>Recommencer</button>
  {/if}
  <figcaption>Pourcentages inventés pour l’exemple.</figcaption>
</figure>

<style>
  .predict {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg);
  }
  .tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .tab {
    font: inherit;
    font-size: 0.95rem;
    padding: 0.4rem 0.8rem;
    border: 2px solid var(--line-strong);
    border-radius: 999px;
    background: var(--surface);
    color: var(--text);
    cursor: pointer;
  }
  .tab:hover { border-color: var(--accent); }
  .tab[aria-pressed='true'] {
    border-color: var(--accent);
    background: var(--accent-soft);
    font-weight: 600;
  }
  .sentence {
    margin: 0;
    font-size: 1.2rem;
    white-space: pre-line;
  }
  .sentence strong { color: var(--accent); }
  .caret { color: var(--muted); }
  .ask { margin: 0; color: var(--muted); }
  .bars {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.4rem;
  }
  .bars li {
    display: grid;
    grid-template-columns: 7rem 1fr 3.5rem;
    align-items: center;
    gap: 0.5rem;
  }
  .word { font-weight: 600; }
  .bar {
    height: 0.8rem;
    border-radius: 999px;
    background: var(--line);
    overflow: hidden;
  }
  .bar span {
    display: block;
    height: 100%;
    background: var(--accent);
  }
  .pct {
    text-align: right;
    font-variant-numeric: tabular-nums;
    color: var(--muted);
  }
  .btn { align-self: flex-start; }
  figcaption { font-size: 0.85rem; color: var(--muted); }
</style>
