<script>
  // Une journée ordinaire, heure par heure : ce que voient les applis,
  // et le profil publicitaire qu'elles en déduisent.
  const day = [
    { time: '7 h 45', act: 'Tu cherches « horaires bus Namur ».', guess: 'Habite près de Namur, prend le bus' },
    { time: '12 h 30', act: 'Tu regardes trois vidéos de recettes végétariennes.', guess: 'Végétarien·ne ?' },
    { time: '15 h 10', act: 'Ton téléphone, localisation activée, passe une heure dans une clinique.', guess: 'Souci de santé ?' },
    { time: '18 h 00', act: 'Tu cherches « poussette légère ».', guess: 'Attend un enfant ?' },
    { time: '22 h 40', act: 'Tu cliques sur une publicité pour un prêt rapide.', guess: 'Fins de mois difficiles ?' },
    { time: '23 h 55', act: 'Tu fais encore défiler ton fil d’actualité.', guess: 'Se couche tard, disponible le soir' },
  ]

  let shown = $state(1)
  let done = $derived(shown === day.length)
</script>

<div class="profile">
  <ol class="day">
    {#each day.slice(0, shown) as d}
      <li><strong>{d.time}</strong> {d.act}</li>
    {/each}
  </ol>

  <div class="card-profile" aria-live="polite">
    <p class="head">🗂️ Ton profil publicitaire :</p>
    <ul>
      {#each day.slice(0, shown) as d}<li>{d.guess}</li>{/each}
    </ul>
  </div>

  {#if done}
    <button class="btn ghost" onclick={() => (shown = 1)}>Recommencer la journée</button>
  {:else}
    <button class="btn" onclick={() => (shown += 1)}>Heure suivante →</button>
  {/if}
</div>

<style>
  .profile { display: grid; gap: 0.6rem; justify-items: start; }
  .day {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.35rem;
    width: 100%;
  }
  .day li {
    padding: 0.4rem 0.7rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
  }
  .card-profile {
    width: 100%;
    box-sizing: border-box;
    padding: 0.6rem 0.9rem;
    border-radius: var(--radius-sm);
    background: var(--accent-soft);
  }
  .head { margin: 0 0 0.3rem; font-weight: 700; }
  .card-profile ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }
  .card-profile li {
    padding: 0.15rem 0.6rem;
    border: 1px solid var(--line-strong);
    border-radius: 999px;
    background: var(--surface);
    font-size: 0.9rem;
  }
</style>
