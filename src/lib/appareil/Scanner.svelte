<script>
  // Simulation : on soumet un élément à l'antivirus et on voit ses trois vérifications
  // (empreinte, réputation, comportement) et son verdict. Le dernier cas montre
  // ce qu'il ne voit pas : un faux site où tu tapes toi-même ton mot de passe.
  const cases = [
    {
      label: '🖼️ photo-vacances.jpg',
      checks: [
        { name: 'Empreinte', result: 'Ne ressemble à aucun malware connu.', level: 'ok' },
        { name: 'Réputation', result: 'Une simple image, rien à signaler.', level: 'ok' },
        { name: 'Comportement', result: 'Une image ne fait rien : elle s’affiche.', level: 'ok' },
      ],
      verdict: 'Laissé passer.',
      level: 'ok',
    },
    {
      label: '📎 Facture_2026.pdf.exe',
      checks: [
        { name: 'Empreinte', result: 'Correspond à un cheval de Troie déjà repéré la semaine dernière.', level: 'bad' },
      ],
      verdict: 'Bloqué tout de suite, et mis en quarantaine.',
      level: 'bad',
      note: 'Le nom se termine par .exe : c’est un programme déguisé en PDF.',
    },
    {
      label: '🎮 jeu-gratuit-setup.exe',
      checks: [
        { name: 'Empreinte', result: 'Inconnue : ce malware est tout neuf, personne ne l’a encore signalé.', level: 'unknown' },
        { name: 'Réputation', result: 'Jamais vu ailleurs, d’un éditeur inconnu : à surveiller.', level: 'warn' },
        { name: 'Comportement', result: 'Une fois lancé, il modifie des centaines de fichiers en une minute, comme un rançongiciel.', level: 'bad' },
      ],
      verdict: 'Arrêté en cours de route. Avec un peu de chance, avant qu’il ait fait trop de dégâts.',
      level: 'warn',
      note: 'Pas de garantie : un malware assez discret peut passer entre les mailles.',
    },
    {
      label: '🏦 Lien vers une fausse page de banque',
      checks: [
        { name: 'Empreinte', result: 'Rien à analyser : aucun programme ne s’installe.', level: 'ok' },
        { name: 'Réputation', result: 'Site créé ce matin, pas encore signalé.', level: 'ok' },
        { name: 'Comportement', result: 'Tu tapes ton mot de passe dans une page web : pour l’antivirus, c’est normal.', level: 'ok' },
      ],
      verdict: 'Laissé passer : c’est toi qui donnes ton mot de passe.',
      level: 'miss',
      note: 'Si le site est déjà signalé, le navigateur ou l’antivirus peut l’afficher en rouge. Mais une arnaque toute neuve passe.',
    },
  ]

  const marks = { ok: '✅', unknown: '❔', warn: '⚠️', bad: '🛑', miss: '😬' }

  let current = $state(null)
  let c = $derived(current === null ? null : cases[current])
</script>

<div class="tabs" role="group" aria-label="Que soumets-tu à l’antivirus ?">
  {#each cases as k, i}
    <button class="tab" aria-pressed={i === current} onclick={() => (current = i)}>{k.label}</button>
  {/each}
</div>

<div class="report" aria-live="polite">
  {#if c}
    {#key current}
      <ol class="checks">
        {#each c.checks as ch, i}
          <li style:animation-delay="{i * 0.35}s">
            <span aria-hidden="true">{marks[ch.level]}</span>
            <span><strong>{ch.name}</strong> : {ch.result}</span>
          </li>
        {/each}
      </ol>
      <p class="verdict {c.level}" style:animation-delay="{c.checks.length * 0.35}s">
        <span aria-hidden="true">{marks[c.level]}</span> {c.verdict}
      </p>
      {#if c.note}<p class="note">{c.note}</p>{/if}
    {/key}
  {:else}
    <p class="note">Choisis un élément ci-dessus pour voir ce que l’antivirus en pense.</p>
  {/if}
</div>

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
  .report {
    display: grid;
    gap: 0.6rem;
    padding: 0.75rem 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
    min-height: 6rem;
  }
  .checks {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.4rem;
  }
  .checks li {
    display: grid;
    grid-template-columns: 1.6rem 1fr;
    animation: appear 0.3s ease-out both;
  }
  .verdict {
    margin: 0;
    padding: 0.5rem 0.75rem;
    border-radius: var(--radius-sm);
    font-weight: 600;
    animation: appear 0.3s ease-out both;
  }
  .verdict.ok { background: var(--good-soft); color: var(--good-text); }
  .verdict.bad, .verdict.warn { background: var(--accent-soft); }
  .verdict.miss { background: var(--bad-soft); color: var(--bad-text); }
  .note { color: var(--muted); margin: 0; }
  @keyframes appear {
    from { opacity: 0; transform: translateY(-0.3rem); }
  }
  @media (prefers-reduced-motion: reduce) {
    .checks li, .verdict { animation: none; }
  }
</style>
