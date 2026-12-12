<script>
  // Question « clique sur le vrai nom de domaine ».
  let { question, answered, onanswer } = $props()
  let chosen = $state(null)

  function pick(i) {
    if (answered) return
    chosen = i
    onanswer(question.parts[i].c === true)
  }

  function stateOf(i, part) {
    if (!answered) return ''
    if (part.c) return 'good'
    return i === chosen ? 'bad' : ''
  }
</script>

<p class="prompt">Clique sur le <strong>vrai nom de domaine</strong> : celui du propriétaire du site.</p>

<div class="urlbar" role="group" aria-label="Adresse à analyser">
  {#each question.parts as part, i}
    {#if 'c' in part}
      <button
        class="seg {stateOf(i, part)}"
        disabled={answered}
        onclick={() => pick(i)}>{part.t}</button>
    {:else}
      <span class="sep">{part.t}</span>
    {/if}
  {/each}
</div>

<style>
  .urlbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 2px;
    padding: 0.75rem 1rem;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: var(--surface);
    font-family: var(--mono);
    font-size: clamp(0.95rem, 2.6vw, 1.15rem);
    overflow-wrap: anywhere;
  }
  .sep {
    color: var(--muted);
  }
  .seg {
    font: inherit;
    padding: 0.15rem 0.3rem;
    border: 1px dashed var(--line-strong);
    border-radius: 6px;
    background: transparent;
    color: var(--text);
    cursor: pointer;
  }
  .seg:hover:not(:disabled) {
    background: var(--accent-soft);
    border-color: var(--accent);
  }
  .seg:disabled {
    cursor: default;
    border-style: solid;
    border-color: transparent;
  }
  .seg.good {
    background: var(--good-soft);
    border-color: var(--good);
    color: var(--good-text);
  }
  .seg.bad {
    background: var(--bad-soft);
    border-color: var(--bad);
    color: var(--bad-text);
    text-decoration: line-through;
  }
</style>
