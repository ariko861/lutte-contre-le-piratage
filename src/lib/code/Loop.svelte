<script>
  // Schéma : une boucle POUR CHAQUE exécutée pas à pas sur une petite boîte de réception.
  // `step` va de 0 (avant la boucle) à messages.length + 1 (après la boucle).
  import Code from './Code.svelte'

  const code = [
    'suspects ← 0',
    'POUR CHAQUE message DANS la boîte',
    '    SI urgent ET lien ALORS',
    '        le mettre dans Suspects',
    '        suspects ← suspects + 1',
    '    FIN SI',
    'FIN POUR',
    'afficher suspects',
  ].join('\n')

  const messages = [
    { title: 'Photos des vacances 🌞', urgent: false, link: true },
    { title: 'Votre colis est bloqué : payez 1,99 € sous 24 h', urgent: true, link: true },
    { title: 'Votre facture de décembre', urgent: false, link: false },
    { title: 'Dernier avis : votre compte sera suspendu aujourd’hui', urgent: true, link: true },
    { title: 'Rappel : rendez-vous chez le dentiste demain', urgent: true, link: false },
  ]
  const suspect = (m) => m.urgent && m.link
  const yn = (b) => (b ? 'oui' : 'non')

  let step = $state(0)
  let done = $derived(Math.min(step, messages.length)) // messages déjà traités
  let count = $derived(messages.slice(0, done).filter(suspect).length)
  let current = $derived(step >= 1 && step <= messages.length ? messages[step - 1] : null)
  let active = $derived(step === 0 ? [0] : current ? (suspect(current) ? [2, 3, 4] : [2]) : [7])
  let status = $derived(
    step === 0
      ? `La boîte contient ${messages.length} messages. La variable suspects vaut 0.`
      : current
        ? `Message ${step} : « ${current.title} ». Urgent : ${yn(current.urgent)}, lien : ${yn(current.link)}. ${suspect(current) ? 'Les deux sont vrais : on le range dans Suspects.' : 'La condition est fausse : on le laisse.'}`
        : `Plus de message : la boucle s’arrête. Le programme affiche ${count}.`,
  )
  let label = $derived(
    step === 0 ? 'Entrer dans la boucle' : step < messages.length ? 'Message suivant' : step === messages.length ? 'Sortir de la boucle' : 'Recommencer',
  )

  function next() {
    step = step > messages.length ? 0 : step + 1
  }
</script>

<figure class="loop">
  <Code {code} {active} />

  <ol class="inbox" aria-label="Boîte de réception">
    {#each messages as m, i}
      <li class:current={i === step - 1} class:sus={i < done && suspect(m)} class:kept={i < done && !suspect(m)}>
        <span class="title">{m.title}</span>
        <span class="tags">
          {#if m.urgent}<span class="tag">⏰ urgent</span>{/if}
          {#if m.link}<span class="tag">🔗 lien</span>{/if}
          {#if i < done}<strong class="verdict">{suspect(m) ? '→ Suspects' : '→ on le laisse'}</strong>{/if}
        </span>
      </li>
    {/each}
  </ol>

  <p class="var">Variable <code>suspects</code> : <strong>{count}</strong></p>
  <p class="status" aria-live="polite">{status}</p>
  <button class="btn" onclick={next}>{label}</button>
  <figcaption>Un vrai filtre anti-arnaque est bien plus subtil : c’est un exemple pour voir la boucle tourner.</figcaption>
</figure>

<style>
  .loop {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .inbox {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.4rem;
  }
  .inbox li {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.25rem 0.75rem;
    padding: 0.45rem 0.75rem;
    border: 2px solid var(--line);
    border-radius: var(--radius-sm);
  }
  .inbox li.current { border-color: var(--accent); background: var(--accent-soft); }
  .inbox li.sus .verdict { color: var(--bad-text); }
  .inbox li.kept .verdict { color: var(--good-text); }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    font-size: 0.9rem;
    color: var(--muted);
  }
  .var, .status { margin: 0; }
  .status { color: var(--muted); }
  .btn { align-self: flex-start; }
  figcaption { font-size: 0.85rem; color: var(--muted); }
</style>
