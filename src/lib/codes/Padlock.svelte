<script>
  // La clé publique racontée avec un cadenas : à chaque étape, ce qui se passe
  // et ce que voit l'espion qui observe tout le trajet.
  const stages = [
    {
      what: '🏦 Le site de ta banque fabrique des cadenas et une seule clé, qu’il garde. Il envoie un cadenas ouvert 🔓 à ton navigateur.',
      spy: 'Un cadenas ouvert. Il peut s’en servir pour fermer quelque chose, mais pas pour ouvrir.',
    },
    {
      what: '💻 Ton navigateur choisit un code secret, le met dans une boîte et la ferme avec le cadenas de la banque 🔒.',
      spy: 'Rien : tout se passe chez toi.',
    },
    {
      what: '📦 La boîte fermée voyage jusqu’à la banque.',
      spy: 'Une boîte fermée. Pour l’ouvrir, il faudrait la clé, qui n’a jamais voyagé.',
    },
    {
      what: '🔑 La banque ouvre la boîte avec sa clé. Vous partagez maintenant un code secret, et toute la suite de la conversation est chiffrée avec lui.',
      spy: 'Des messages illisibles.',
    },
  ]

  let shown = $state(1)
  let done = $derived(shown === stages.length)
</script>

<div class="padlock">
  <ol>
    {#each stages.slice(0, shown) as s}
      <li>
        <p>{s.what}</p>
        <p class="spy">🕵️ L’espion voit : {s.spy}</p>
      </li>
    {/each}
  </ol>
  {#if done}
    <button class="btn ghost" onclick={() => (shown = 1)}>Recommencer</button>
  {:else}
    <button class="btn" onclick={() => (shown += 1)}>Étape suivante →</button>
  {/if}
</div>

<style>
  .padlock { display: grid; gap: 0.6rem; justify-items: start; }
  ol { margin: 0; padding-left: 1.5rem; display: grid; gap: 0.5rem; width: 100%; }
  li { padding: 0.5rem 0.75rem; border: 1px solid var(--line); border-radius: var(--radius-sm); }
  p { margin: 0; }
  .spy { margin-top: 0.3rem; color: var(--muted); font-size: 0.95rem; }
</style>
