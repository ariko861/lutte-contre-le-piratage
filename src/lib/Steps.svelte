<script>
  // Leçon découpée en étapes : une idée par écran, on avance à son rythme.
  // steps : [{ title, body }], où body est un snippet.
  // Sans onstart (module sans quiz), la dernière étape ramène à l'accueil.
  import { tick } from 'svelte'

  let { title, steps, onstart, onback } = $props()

  let i = $state(0)
  let card
  let heading = $state()
  let step = $derived(steps[i])
  let last = $derived(i === steps.length - 1)

  async function go(n) {
    i = n
    await tick()
    // Ramène le haut de l'étape à l'écran et y place le focus clavier.
    if (card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: 'start' })
    heading.focus({ preventScroll: true })
  }
</script>

<section class="card" bind:this={card}>
  <header>
    <h2>{title}</h2>
    <div class="progress" role="progressbar" aria-label="Progression de la leçon" aria-valuemin="1" aria-valuemax={steps.length} aria-valuenow={i + 1} aria-valuetext="Étape {i + 1} sur {steps.length}">
      {#each steps as _, k}<span class:done={k <= i}></span>{/each}
    </div>
    <p class="count">Étape {i + 1} sur {steps.length}</p>
  </header>

  {#key i}
    <h3 bind:this={heading} tabindex="-1">{step.title}</h3>
    {@render step.body()}
  {/key}

  <div class="actions">
    {#if i === 0}
      <button class="btn ghost" onclick={onback}>← Retour</button>
    {:else}
      <button class="btn ghost" onclick={() => go(i - 1)}>← Précédent</button>
    {/if}
    {#if last && onstart}
      <button class="btn" onclick={onstart}>Je suis prêt·e, au quiz !</button>
    {:else if last}
      <button class="btn" onclick={onback}>Terminer</button>
    {:else}
      <button class="btn" onclick={() => go(i + 1)}>Suivant →</button>
    {/if}
  </div>
</section>

<style>
  header {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .progress {
    display: flex;
    gap: 0.35rem;
  }
  .progress span {
    flex: 1;
    height: 6px;
    border-radius: 999px;
    background: var(--line);
  }
  .progress span.done { background: var(--accent); }
  .count {
    margin: 0;
    font-size: 0.9rem;
    color: var(--muted);
  }
  h3 {
    margin: 0.5rem 0 0;
    font-size: 1.25rem;
  }
  h3:focus { outline: none; }
  .actions { margin-top: 0.5rem; }
</style>
