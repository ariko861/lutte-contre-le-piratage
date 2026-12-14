<script>
  // Ce que ce site a noté dans le carnet du navigateur (localStorage), lu en direct.
  const notes = Object.keys(localStorage)
    .filter((k) => k.startsWith('lcp.'))
    .sort()
    .map((k) => ({ key: k, value: localStorage.getItem(k), label: label(k) }))

  function label(k) {
    if (k === 'lcp.theme') return 'le thème que tu as choisi'
    if (k.startsWith('lcp.best.')) return `ton meilleur score au module « ${k.slice(9)} »`
    return ''
  }
</script>

<div class="notebook">
  <p class="head">📒 Le carnet de ton navigateur, pour ce site :</p>
  {#if notes.length}
    <ul>
      {#each notes as n}
        <li><code>{n.key} = {n.value}</code>{#if n.label}<span> : {n.label}</span>{/if}</li>
      {/each}
    </ul>
  {:else}
    <p>Rien pour l’instant. Fais un quiz, puis reviens ici : ton score y sera noté.</p>
  {/if}
</div>

<style>
  .notebook {
    padding: 0.75rem 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
  }
  .head { margin: 0 0 0.4rem; font-weight: 700; }
  ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.3rem; }
  p { margin: 0; }
  code { overflow-wrap: anywhere; }
  span { color: var(--muted); }
</style>
