<script>
  // Schéma : l'IA complète une phrase en choisissant, à chaque fois, un mot probable.
  // Les pourcentages sont inventés pour l'exemple.
  const start = 'Votre colis est'
  const turns = [
    [['en', 45], ['bloqué', 30], ['arrivé', 20], ['violet', 0]],
    [['attente', 55], ['cours', 30], ['route', 14], ['pyjama', 0]],
    [['de', 70], ['depuis', 20], ['.', 9], ['girafe', 0]],
    [['paiement', 40], ['livraison', 35], ['confirmation', 20], ['pluie', 0]],
  ]

  let n = $state(0)
  let words = $derived(turns.slice(0, n).map((t) => t[0][0]))
  let done = $derived(n === turns.length)
</script>

<figure class="predict">
  <p class="sentence" aria-live="polite">
    {start}{#each words as w}{' '}<strong>{w}</strong>{/each}{#if !done}{' '}<span class="caret">…</span>{/if}
  </p>

  {#if !done}
    <p class="ask">Quel mot vient ensuite ? D’après tout ce qu’elle a lu, l’IA estime :</p>
    <ul class="bars">
      {#each turns[n] as [w, p]}
        <li>
          <span class="word">{w}</span>
          <span class="bar"><span style:width="{p}%"></span></span>
          <span class="pct">{p ? `${p} %` : '≈ 0 %'}</span>
        </li>
      {/each}
    </ul>
    <button class="btn" onclick={() => n++}>Ajouter le mot le plus probable</button>
  {:else}
    <p class="ask">Une phrase d’arnaque crédible, sans faute, écrite mot par mot… sans rien comprendre au colis.</p>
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
    border-radius: 12px;
    background: var(--bg);
  }
  .sentence {
    margin: 0;
    font-size: 1.2rem;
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
