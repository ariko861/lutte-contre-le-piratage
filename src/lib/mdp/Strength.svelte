<script>
  // Combien de combinaisons pour un mot de passe tiré au hasard, et combien de temps
  // pour toutes les essayer à 10 milliards d'essais par seconde (ordre de grandeur
  // d'un pirate bien équipé face à des mots de passe mal rangés).
  const SPEED = 1e10
  const WORDS = 7776 // liste de mots de type « Diceware »

  let mode = $state('chars') // chars | words
  let length = $state(8)
  let lower = $state(true)
  let upper = $state(false)
  let digits = $state(false)
  let symbols = $state(false)
  let words = $state(5)

  let alphabet = $derived((lower ? 26 : 0) + (upper ? 26 : 0) + (digits ? 10 : 0) + (symbols ? 33 : 0))
  let combos = $derived(mode === 'chars' ? alphabet ** length : WORDS ** words)

  function count(n) {
    if (n < 1e6) return n.toLocaleString('fr-BE')
    if (n < 1e9) return `${Math.round(n / 1e6).toLocaleString('fr-BE')} millions`
    if (n < 1e12) return `${Math.round(n / 1e9).toLocaleString('fr-BE')} milliards`
    return `un nombre à ${Math.floor(Math.log10(n)) + 1} chiffres`
  }

  function duration(n) {
    const s = n / SPEED
    if (s < 1) return 'moins d’une seconde'
    if (s < 60) return `${Math.round(s)} secondes`
    if (s < 3600) return `${Math.round(s / 60)} minutes`
    if (s < 86400) return `${Math.round(s / 3600)} heures`
    const y = s / 31557600
    if (y < 1) return `${Math.round(s / 86400)} jours`
    if (y < 1e3) return `${Math.round(y)} ans`
    if (y < 1e6) return `${Math.round(y / 1e3)} mille ans`
    if (y < 1e9) return `${Math.round(y / 1e6)} millions d’années`
    if (y < 1.38e10) return `${Math.round(y / 1e9)} milliards d’années`
    return 'plus longtemps que l’âge de l’Univers'
  }

  const sample = ['cheval', 'nuage', 'trottinette', 'citron', 'phare', 'gaufre']
</script>

<div class="strength">
  <div class="modes" role="group" aria-label="Type de mot de passe">
    <button class="btn" class:ghost={mode !== 'chars'} aria-pressed={mode === 'chars'} onclick={() => (mode = 'chars')}>Des caractères</button>
    <button class="btn" class:ghost={mode !== 'words'} aria-pressed={mode === 'words'} onclick={() => (mode = 'words')}>Des mots</button>
  </div>

  {#if mode === 'chars'}
    <label class="range">
      Longueur : <strong>{length} caractères</strong>
      <input type="range" min="4" max="20" bind:value={length} />
    </label>
    <fieldset>
      <legend>Avec :</legend>
      <label><input type="checkbox" bind:checked={lower} /> minuscules</label>
      <label><input type="checkbox" bind:checked={upper} /> majuscules</label>
      <label><input type="checkbox" bind:checked={digits} /> chiffres</label>
      <label><input type="checkbox" bind:checked={symbols} /> symboles (!?#…)</label>
    </fieldset>
  {:else}
    <label class="range">
      Nombre de mots : <strong>{words}</strong>
      <input type="range" min="2" max="6" bind:value={words} />
    </label>
    <p class="example">Par exemple : <code>{sample.slice(0, words).join('-')}</code></p>
  {/if}

  <div class="out" aria-live="polite">
    {#if mode === 'chars' && !alphabet}
      <p>Coche au moins une sorte de caractères.</p>
    {:else}
      <p>Combinaisons possibles : <strong>{count(combos)}</strong></p>
      <p>Temps pour toutes les essayer : <strong>{duration(combos)}</strong></p>
    {/if}
  </div>
</div>

<style>
  .strength {
    display: grid;
    gap: 0.6rem;
    padding: 0.75rem 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
  }
  .modes { display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .modes .btn { padding: 0.35rem 0.7rem; font-size: 0.9rem; }
  .range { display: grid; gap: 0.3rem; }
  .range input { width: 100%; accent-color: var(--accent); }
  fieldset {
    margin: 0;
    padding: 0;
    border: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem 1rem;
  }
  legend { padding: 0; margin-bottom: 0.2rem; }
  fieldset input { accent-color: var(--accent); }
  .example { margin: 0; }
  .out {
    padding: 0.6rem 0.8rem;
    border-radius: var(--radius-sm);
    background: var(--accent-soft);
  }
  .out p { margin: 0; }
</style>
