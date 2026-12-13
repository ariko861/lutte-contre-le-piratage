<script>
  // Question « arnaque ou légitime ? » sur un e-mail entier.
  import EmailView from './EmailView.svelte'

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

<p class="prompt">Cet e-mail est-il une arnaque ?</p>

<EmailView email={question.email} />

<div class="choices">
  <button class="choice {stateOf('legit')}" disabled={answered} onclick={() => choose('legit')}>
    ✅ Légitime
  </button>
  <button class="choice {stateOf('phish')}" disabled={answered} onclick={() => choose('phish')}>
    🎣 Arnaque
  </button>
</div>

<style>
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
