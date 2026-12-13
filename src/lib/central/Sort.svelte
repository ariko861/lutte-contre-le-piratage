<script>
  // Question « range chaque élément dans la bonne catégorie », puis on valide.
  // Score = éléments bien rangés / nombre d'éléments, entre 0 et 1.
  let { question, answered, onanswer } = $props()
  let chosen = $state({}) // indice de l'élément → id de la catégorie

  let done = $derived(Object.keys(chosen).length === question.items.length)

  function choose(i, bin) {
    if (answered) return
    chosen = { ...chosen, [i]: bin }
  }

  function validate() {
    const right = question.items.filter((item, i) => chosen[i] === item.bin).length
    onanswer(right / question.items.length)
  }

  function stateOf(i, bin) {
    const item = question.items[i]
    if (!answered) return chosen[i] === bin ? 'selected' : ''
    if (item.bin === bin) return chosen[i] === bin ? 'good' : 'missed'
    return chosen[i] === bin ? 'bad' : ''
  }
</script>

<p class="prompt">{question.prompt}</p>

<ul class="items">
  {#each question.items as item, i}
    <li>
      <span class="name">{item.t}</span>
      <span class="bins" role="group" aria-label={item.t}>
        {#each question.bins as bin}
          <button
            class="bin {stateOf(i, bin.id)}"
            aria-pressed={chosen[i] === bin.id}
            disabled={answered}
            onclick={() => choose(i, bin.id)}>{bin.label}</button>
        {/each}
      </span>
    </li>
  {/each}
</ul>

{#if !answered}
  <div class="actions">
    <button class="btn" onclick={validate} disabled={!done}>Valider</button>
  </div>
{/if}

<style>
  .items {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 0.5rem;
  }
  .items li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
  }
  .name { font-weight: 600; }
  .bins {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .bin {
    font: inherit;
    font-size: 0.9rem;
    padding: 0.3rem 0.7rem;
    border: 2px solid var(--line-strong);
    border-radius: 999px;
    background: var(--surface);
    color: var(--text);
    cursor: pointer;
  }
  .bin:hover:not(:disabled) { border-color: var(--accent); }
  .bin:disabled { cursor: default; opacity: 0.5; }
  .bin.selected {
    border-color: var(--accent);
    background: var(--accent-soft);
    font-weight: 600;
  }
  .bin.good, .bin.bad, .bin.missed { opacity: 1; font-weight: 600; }
  .bin.good {
    border-color: var(--good);
    background: var(--good-soft);
    color: var(--good-text);
  }
  .bin.bad {
    border-color: var(--bad);
    background: var(--bad-soft);
    color: var(--bad-text);
  }
  .bin.missed {
    border-color: var(--good);
    border-style: dashed;
    color: var(--good-text);
  }
  .btn:disabled { opacity: 0.5; cursor: default; }
</style>
