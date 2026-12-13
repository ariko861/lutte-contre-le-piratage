<script>
  // Question « remets dans l'ordre » : on clique les étapes une à une, puis on valide.
  // Score = étapes à la bonne place / nombre d'étapes, entre 0 et 1.
  let { question, answered, onanswer } = $props()

  // Les étapes sont repérées par leur indice dans le bon ordre.
  function shuffled(n) {
    const ids = [...Array(n).keys()]
    do {
      for (let i = n - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[ids[i], ids[j]] = [ids[j], ids[i]]
      }
    } while (ids.every((id, i) => id === i))
    return ids
  }

  // Le quiz recrée ce composant à chaque question : lire `question` une fois suffit.
  // svelte-ignore state_referenced_locally
  let pool = $state(shuffled(question.steps.length))
  let placed = $state([])

  function place(id) {
    pool = pool.filter((x) => x !== id)
    placed = [...placed, id]
  }

  function unplace(id) {
    if (answered) return
    placed = placed.filter((x) => x !== id)
    pool = [...pool, id]
  }

  function validate() {
    const right = placed.filter((id, i) => id === i).length
    onanswer(right / placed.length)
  }
</script>

<p class="prompt">{question.prompt}</p>

<ol class="placed" aria-label="Ton ordre">
  {#each placed as id, i}
    <li>
      <button
        class="step {answered ? (id === i ? 'good' : 'bad') : ''}"
        disabled={answered}
        onclick={() => unplace(id)}
        title={answered ? '' : 'Retirer'}>
        <span class="num">{i + 1}</span>
        <span>{question.steps[id]}</span>
        {#if answered && id !== i}<span class="fix">→ n° {id + 1}</span>{/if}
      </button>
    </li>
  {/each}
  {#each pool as _, k}
    <li class="empty"><span class="num">{placed.length + k + 1}</span></li>
  {/each}
</ol>

{#if !answered}
  {#if pool.length}
    <p class="hint">Clique sur l’étape qui vient ensuite :</p>
    <div class="pool">
      {#each pool as id}
        <button class="step" onclick={() => place(id)}>{question.steps[id]}</button>
      {/each}
    </div>
  {/if}
  <div class="actions">
    <button class="btn" onclick={validate} disabled={pool.length > 0}>Valider</button>
  </div>
{/if}

<style>
  .placed {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 0.4rem;
  }
  .pool {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .hint {
    margin: 0;
    color: var(--muted);
  }
  .step {
    font: inherit;
    text-align: left;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    width: 100%;
    padding: 0.55rem 0.8rem;
    border: 2px solid var(--line-strong);
    border-radius: var(--radius-sm);
    background: var(--surface);
    color: var(--text);
    cursor: pointer;
  }
  .pool .step {
    width: auto;
    border-style: dashed;
  }
  .step:hover:not(:disabled) {
    border-color: var(--accent);
    background: var(--accent-soft);
  }
  .step:disabled { cursor: default; }
  .step.good {
    border-color: var(--good);
    background: var(--good-soft);
    color: var(--good-text);
  }
  .step.bad {
    border-color: var(--bad);
    background: var(--bad-soft);
    color: var(--bad-text);
  }
  .empty {
    display: flex;
    align-items: center;
    min-height: 2.75rem;
    padding: 0 0.8rem;
    border: 2px dashed var(--line);
    border-radius: var(--radius-sm);
  }
  .num {
    flex: none;
    display: inline-grid;
    place-items: center;
    width: 1.6rem;
    height: 1.6rem;
    border-radius: 50%;
    background: var(--line);
    color: var(--text);
    font-size: 0.85rem;
    font-weight: 700;
  }
  .fix {
    margin-left: auto;
    font-size: 0.85rem;
    font-weight: 600;
    white-space: nowrap;
  }
  .btn:disabled { opacity: 0.5; cursor: default; }
</style>
