<script>
  // Schéma animé : un appareil (client) pose une question, le serveur répond.
  const examples = [
    {
      label: '🌐 Ouvrir un site',
      client: 'Ton navigateur',
      server: 'Serveur de rtbf.be',
      question: 'Envoie-moi la page d’accueil de rtbf.be.',
      answer: 'La voici : textes, images, vidéos.',
    },
    {
      label: '✉️ Ouvrir ta boîte mail',
      client: 'Ton appli mail',
      server: 'Serveur de ton fournisseur d’e-mail',
      question: 'Y a-t-il de nouveaux e-mails pour Camille ?',
      answer: 'Oui, 3 nouveaux. Les voici.',
    },
    {
      label: '🌦️ Regarder la météo',
      client: 'Ton appli météo',
      server: 'Serveur météo',
      question: 'Quel temps fera-t-il demain à Namur ?',
      answer: '12 °C, averses l’après-midi.',
    },
  ]

  let current = $state(0)
  let ex = $derived(examples[current])
</script>

<div class="tabs" role="group" aria-label="Choisis un exemple">
  {#each examples as e, i}
    <button class="tab" aria-pressed={i === current} onclick={() => (current = i)}>{e.label}</button>
  {/each}
</div>

{#key current}
  <figure class="dialog">
    <div class="node">
      <span class="icon" aria-hidden="true">📱</span>
      <strong>Client</strong>
      <span class="sub">{ex.client}</span>
    </div>

    <div class="wire">
      <p class="msg question"><span class="arrow" aria-hidden="true">→</span> {ex.question}</p>
      <p class="msg answer"><span class="arrow" aria-hidden="true">←</span> {ex.answer}</p>
    </div>

    <div class="node">
      <span class="icon" aria-hidden="true">🖥️</span>
      <strong>Serveur</strong>
      <span class="sub">{ex.server}</span>
    </div>
  </figure>
{/key}

<style>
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
  .dialog {
    margin: 0;
    display: grid;
    grid-template-columns: 7rem 1fr 7rem;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg);
  }
  .node {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.1rem;
  }
  .icon { font-size: 2.2rem; line-height: 1.2; }
  .sub {
    font-size: 0.85rem;
    color: var(--muted);
  }
  .wire {
    display: grid;
    gap: 0.75rem;
  }
  .msg {
    margin: 0;
    padding: 0.5rem 0.75rem;
    border-radius: var(--radius-sm);
    font-size: 0.95rem;
  }
  .arrow { font-weight: 800; }
  .question {
    background: var(--accent-soft);
    border: 1px solid var(--accent);
    margin-right: 1.5rem;
    animation: to-server 0.6s ease-out both;
  }
  .answer {
    background: var(--good-soft);
    border: 1px solid var(--good);
    color: var(--good-text);
    margin-left: 1.5rem;
    text-align: right;
    animation: to-client 0.6s ease-out 0.9s both;
  }
  @keyframes to-server {
    from { opacity: 0; transform: translateX(-2rem); }
  }
  @keyframes to-client {
    from { opacity: 0; transform: translateX(2rem); }
  }
  @media (prefers-reduced-motion: reduce) {
    .question, .answer { animation: none; }
  }
  @media (width < 560px) {
    .dialog { grid-template-columns: 1fr; }
    .question, .answer { margin: 0; }
  }
</style>
