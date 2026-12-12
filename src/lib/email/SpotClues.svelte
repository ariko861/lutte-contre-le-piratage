<script>
  // Question « trouve les indices » : on sélectionne les zones suspectes, puis on valide.
  // Score = (indices trouvés - leurres sélectionnés) / nombre d'indices, entre 0 et 1.
  import EmailView from './EmailView.svelte'

  let { question, answered, onanswer } = $props()
  let selected = $state(new Set())

  let suspects = $derived(Object.keys(question.zones).filter((id) => question.zones[id].suspect))

  function toggle(id) {
    const next = new Set(selected)
    next.has(id) ? next.delete(id) : next.add(id)
    selected = next
  }

  function validate() {
    const found = suspects.filter((id) => selected.has(id)).length
    const wrong = [...selected].filter((id) => !question.zones[id].suspect).length
    onanswer(Math.max(0, found - wrong) / suspects.length)
  }

  function zoneClass(id) {
    if (!answered) return selected.has(id) ? 'selected' : ''
    const suspect = question.zones[id].suspect
    if (suspect) return selected.has(id) ? 'found' : 'missed'
    return selected.has(id) ? 'wrong' : ''
  }

  // Après validation : tous les indices, puis les leurres que le joueur a sélectionnés.
  let review = $derived(
    Object.entries(question.zones).filter(([id, z]) => z.suspect || selected.has(id)),
  )

  function icon(id, z) {
    if (z.suspect) return selected.has(id) ? '✅' : '⚠️'
    return '❌'
  }
</script>

<p class="prompt">
  Clique sur les <strong>{suspects.length} éléments suspects</strong>, puis valide. Attention, certains éléments cliquables sont normaux.
</p>

<EmailView email={question.email} {zoneClass} ontoggle={toggle} locked={answered} />

{#if !answered}
  <div class="actions">
    <button class="btn" onclick={validate} disabled={selected.size === 0}>
      Valider ({selected.size} sélectionné{selected.size > 1 ? 's' : ''})
    </button>
  </div>
{:else}
  <ul class="review">
    {#each review as [id, z]}
      <li><span aria-hidden="true">{icon(id, z)}</span> {z.why}</li>
    {/each}
  </ul>
  <p class="legend">✅ trouvé · ⚠️ manqué · ❌ pas un indice</p>
{/if}

<style>
  .btn:disabled { opacity: 0.5; cursor: default; }
  .review {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 0.5rem;
  }
  .review li {
    display: grid;
    grid-template-columns: 1.6rem 1fr;
  }
  .legend {
    margin: 0;
    font-size: 0.85rem;
    color: var(--muted);
  }
</style>
