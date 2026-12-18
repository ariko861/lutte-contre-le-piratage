<script>
  // Schéma : une action de tous les jours traverse les couches de l'appareil,
  // de toi jusqu'au matériel. L'appli ne touche jamais le matériel elle-même :
  // elle passe par le système d'exploitation.
  const layers = [
    { id: 'you', icon: '🧑', name: 'Toi' },
    { id: 'app', icon: '📦', name: 'L’appli' },
    { id: 'os', icon: '🎛️', name: 'Le système d’exploitation' },
    { id: 'hw', icon: '🔩', name: 'Le matériel' },
  ]

  const actions = [
    {
      label: '📷 Prendre une photo dans WhatsApp',
      you: 'Tu appuies sur l’appareil photo dans WhatsApp.',
      app: 'WhatsApp : « Système, j’ai besoin de la caméra. »',
      os: 'Le système vérifie si tu as autorisé WhatsApp à utiliser la caméra. La première fois, il te pose la question. Si c’est oui, il allume la caméra et passe l’image à WhatsApp, et à personne d’autre.',
      hw: 'La caméra capte l’image.',
    },
    {
      label: '💾 Enregistrer une lettre',
      you: 'Tu cliques sur « Enregistrer ».',
      app: 'Le traitement de texte : « Système, range ce texte dans Documents, sous le nom lettre. »',
      os: 'Le système vérifie que l’appli a le droit d’écrire là, trouve de la place libre sur le disque, et note où il a rangé chaque morceau.',
      hw: 'Le disque garde le texte, même une fois l’appareil éteint.',
    },
    {
      label: '🌐 Ouvrir un site',
      you: 'Tu tapes rtbf.be dans le navigateur.',
      app: 'Le navigateur : « Système, envoie cette demande sur le réseau. »',
      os: 'Le système fait partir la demande par le Wi-Fi, puis rapporte la réponse au navigateur, et pas à une autre appli.',
      hw: 'La puce Wi-Fi envoie la demande, par ondes radio, vers ta box.',
    },
  ]

  let current = $state(0)
  let action = $derived(actions[current])
</script>

<div class="tabs" role="group" aria-label="Choisis une action">
  {#each actions as a, i}
    <button class="tab" aria-pressed={i === current} onclick={() => (current = i)}>{a.label}</button>
  {/each}
</div>

{#key current}
  <ol class="layers" aria-live="polite">
    {#each layers as l, i}
      <li class={l.id} style:animation-delay="{i * 0.25}s">
        <span class="icon" aria-hidden="true">{l.icon}</span>
        <div>
          <strong>{l.name}</strong>
          <p>{action[l.id]}</p>
        </div>
      </li>
    {/each}
  </ol>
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
  .layers {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0;
  }
  .layers li {
    display: grid;
    grid-template-columns: 2.2rem 1fr;
    gap: 0.5rem;
    padding: 0.6rem 0.8rem;
    border: 1px solid var(--line);
    background: var(--surface);
    animation: appear 0.4s ease-out both;
  }
  .layers li + li { border-top: none; }
  .layers li:first-child { border-radius: var(--radius-sm) var(--radius-sm) 0 0; }
  .layers li:last-child { border-radius: 0 0 var(--radius-sm) var(--radius-sm); }
  .layers li.os {
    background: var(--accent-soft);
    border-color: var(--accent);
  }
  .layers p { margin: 0.2rem 0 0; }
  .icon { font-size: 1.5rem; line-height: 1.3; }
  @keyframes appear {
    from { opacity: 0; transform: translateY(-0.4rem); }
  }
  @media (prefers-reduced-motion: reduce) {
    .layers li { animation: none; }
  }
</style>
