<script>
  // Question « sûr ou piégé ? » sur une URL replacée dans un contexte.
  let { question, answered, onanswer } = $props()
  let chosen = $state(null)

  function choose(value) {
    if (answered) return
    chosen = value
    onanswer(value === question.answer)
  }

  function stateOf(value) {
    if (!answered) return ''
    if (value === question.answer) return 'good'
    return value === chosen ? 'bad' : ''
  }
</script>

<p class="context">{question.context}</p>

<div class="urlbar" aria-label="Adresse à analyser">{question.url}</div>

<p class="prompt">Ce lien est-il sûr ?</p>

<div class="choices">
  <button class="choice {stateOf('safe')}" disabled={answered} onclick={() => choose('safe')}>
    ✅ Sûr
  </button>
  <button class="choice {stateOf('trap')}" disabled={answered} onclick={() => choose('trap')}>
    🎣 Piégé
  </button>
</div>

<style>
  .context {
    padding: 0.75rem 1rem;
    border-left: 4px solid var(--accent);
    background: var(--accent-soft);
    border-radius: 0 8px 8px 0;
  }
  .urlbar {
    padding: 0.75rem 1rem;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: var(--surface);
    font-family: var(--mono);
    font-size: clamp(0.95rem, 2.6vw, 1.15rem);
    overflow-wrap: anywhere;
  }
  .choices {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }
  .choice {
    font: inherit;
    font-size: 1.1rem;
    font-weight: 600;
    padding: 0.9rem;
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
