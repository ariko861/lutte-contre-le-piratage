<script>
  // Schéma : pour chaque usage de l'IA, ce qui part sur les serveurs de l'entreprise
  // qui la fait tourner, et ce qui reste où il est.
  const places = [
    { id: 'pc', icon: '💻', label: 'Ton ordinateur' },
    { id: 'm365', icon: '📬', label: 'Tes e-mails et SharePoint (Microsoft)' },
    { id: 'ai', icon: '🤖', label: 'Les serveurs de l’IA (Anthropic)' },
  ]

  const cases = [
    {
      label: '💬 Tu poses une question',
      from: ['pc'],
      sent: ['Ta question, et les fichiers que tu ajoutes toi-même', 'Toute la conversation qui précède'],
      stays: ['Le reste de ton ordinateur'],
    },
    {
      label: '📬 « Résume mes e-mails »',
      from: ['m365'],
      sent: ['Ta demande', 'Les e-mails que Claude ouvre pour répondre (ou des extraits)', 'Les résultats de ses recherches dans ta boîte'],
      stays: ['Les e-mails qu’il n’ouvre pas', 'Ton mot de passe : le connecteur utilise une autorisation, pas ton code'],
    },
    {
      label: '📁 « Trouve le rapport sur SharePoint »',
      from: ['m365'],
      sent: ['La liste des fichiers trouvés', 'Le contenu des documents que Claude lit'],
      stays: ['Les documents qu’il ne lit pas'],
    },
    {
      label: '⌨️ Claude Code travaille dans un dossier',
      from: ['pc'],
      sent: ['Le contenu de chaque fichier qu’il lit', 'Le résultat de chaque commande qu’il lance', 'Le nom des fichiers et dossiers qu’il parcourt'],
      stays: ['Les fichiers qu’il n’ouvre jamais'],
    },
  ]

  let current = $state(0)
  let c = $derived(cases[current])
</script>

<figure class="flow">
  <div class="tabs" role="group" aria-label="Choisis une situation">
    {#each cases as e, i}
      <button class="tab" aria-pressed={i === current} onclick={() => (current = i)}>{e.label}</button>
    {/each}
  </div>

  <ol class="places" aria-hidden="true">
    {#each places as p}
      <li class:from={c.from.includes(p.id)} class:to={p.id === 'ai'}>
        <span class="icon">{p.icon}</span>{p.label}
      </li>
    {/each}
  </ol>

  <div class="lists" aria-live="polite">
    <div class="sent">
      <h4>➡️ Part chez Anthropic</h4>
      <ul>{#each c.sent as s}<li>{s}</li>{/each}</ul>
    </div>
    <div class="stays">
      <h4>🏠 Reste où il est</h4>
      <ul>{#each c.stays as s}<li>{s}</li>{/each}</ul>
    </div>
  </div>
</figure>

<style>
  .flow {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg);
  }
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
  .places {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
  }
  .places li {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.25rem;
    padding: 0.6rem 0.4rem;
    font-size: 0.9rem;
    border: 2px dashed var(--line-strong);
    border-radius: var(--radius-sm);
    color: var(--muted);
  }
  .places li.from {
    border-style: solid;
    border-color: var(--warn);
    color: var(--text);
  }
  .places li.to {
    border-style: solid;
    border-color: var(--accent);
    background: var(--accent-soft);
    color: var(--text);
  }
  .icon { font-size: 1.5rem; }
  .lists {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 0.75rem;
  }
  .lists h4 { margin: 0 0 0.25rem; font-size: 1rem; }
  .lists ul { margin: 0; padding-left: 1.25rem; }
  .sent h4 { color: var(--accent); }
  .stays h4 { color: var(--good-text); }
</style>
