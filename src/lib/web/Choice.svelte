<script>
  // Question à choix multiple : une seule bonne réponse.
  let { question, answered, onanswer } = $props()
  let chosen = $state(null)

  function choose(i) {
    if (answered) return
    chosen = i
    onanswer(question.options[i].ok === true)
  }

  function stateOf(i, option) {
    if (!answered) return ''
    if (option.ok) return 'good'
    return i === chosen ? 'bad' : ''
  }
</script>

{#if question.context}<p class="context">{question.context}</p>{/if}

{#if question.code}<pre class="code"><code>{question.code}</code></pre>{/if}

<p class="prompt">{question.prompt}</p>

<div class="choices">
  {#each question.options as option, i}
    <button class="choice {stateOf(i, option)}" disabled={answered} onclick={() => choose(i)}>
      {option.t}
    </button>
  {/each}
</div>

<style>
  .context {
    padding: 0.75rem 1rem;
    border-left: 4px solid var(--accent);
    background: var(--accent-soft);
    border-radius: 0 8px 8px 0;
  }
  .choices {
    display: grid;
    gap: 0.6rem;
  }
  .choice {
    font: inherit;
    text-align: left;
    padding: 0.8rem 1rem;
    border: 2px solid var(--line-strong);
    border-radius: var(--radius);
    background: var(--surface);
    color: var(--text);
    cursor: pointer;
  }
  .choice:hover:not(:disabled) {
    border-color: var(--accent);
    background: var(--accent-soft);
  }
  .choice:disabled {
    cursor: default;
    opacity: 0.6;
  }
  .choice.good {
    opacity: 1;
    border-color: var(--good);
    background: var(--good-soft);
    color: var(--good-text);
  }
  .choice.bad {
    opacity: 1;
    border-color: var(--bad);
    background: var(--bad-soft);
    color: var(--bad-text);
  }
</style>
