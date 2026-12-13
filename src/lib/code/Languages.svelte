<script>
  // Schéma : le même petit programme écrit en pseudo-code et dans trois vrais langages.
  import Code from './Code.svelte'

  const versions = [
    {
      label: 'Pseudo-code',
      code: 'âge ← 20\nSI âge ≥ 18 ALORS\n    afficher "Bienvenue"\nSINON\n    afficher "Accès refusé"\nFIN SI',
      note: 'Écrit pour les humains : aucun ordinateur ne l’exécute tel quel.',
    },
    {
      label: 'Python',
      code: 'age = 20\nif age >= 18:\n    print("Bienvenue")\nelse:\n    print("Accès refusé")',
      note: 'Ce sont les espaces en début de ligne qui disent ce qui est « dans » le if ou le else. Et = veut dire « reçoit », comme notre flèche.',
    },
    {
      label: 'JavaScript',
      code: 'let age = 20;\nif (age >= 18) {\n  console.log("Bienvenue");\n} else {\n  console.log("Accès refusé");\n}',
      note: 'Les accolades { } entourent ce qui est « dans » le if ou le else, et chaque instruction finit par un point-virgule.',
    },
    {
      label: 'PHP',
      code: '$age = 20;\nif ($age >= 18) {\n    echo "Bienvenue";\n} else {\n    echo "Accès refusé";\n}',
      note: 'Presque comme JavaScript, mais les noms de variables commencent par un $.',
    },
  ]

  let current = $state(0)
  let v = $derived(versions[current])
</script>

<figure class="langs">
  <div class="tabs" role="group" aria-label="Choisis un langage">
    {#each versions as x, i}
      <button class="tab" aria-pressed={i === current} onclick={() => (current = i)}>{x.label}</button>
    {/each}
  </div>
  <Code code={v.code} />
  <p class="note" aria-live="polite">{v.note}</p>
</figure>

<style>
  .langs {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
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
  .note { margin: 0; color: var(--muted); }
</style>
