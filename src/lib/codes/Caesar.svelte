<script>
  // Code de César : chaque lettre est décalée du même nombre de rangs.
  // On tourne la « roue » jusqu'à ce que le message devienne lisible.
  import { shift, alphabet } from './cipher.js'

  const plain = 'RENDEZ-VOUS A LA GARE DE NAMUR A MIDI'
  const key = 3
  const secret = shift(plain, key)

  let k = $state(0)
  let decoded = $derived(shift(secret, -k))
  let found = $derived(k === key)
</script>

<div class="caesar">
  <p class="secret">Message intercepté : <code>{secret}</code></p>

  <div class="wheel" aria-hidden="true">
    <code>{alphabet}</code>
    <code>{shift(alphabet, k)}</code>
  </div>

  <div class="controls">
    <button class="btn ghost" onclick={() => (k = (k + 25) % 26)} aria-label="Décaler d’un rang en moins">←</button>
    <label>Décalage : <input type="range" min="0" max="25" bind:value={k} /> <strong>{k}</strong></label>
    <button class="btn ghost" onclick={() => (k = (k + 1) % 26)} aria-label="Décaler d’un rang en plus">→</button>
  </div>

  <p class="out" class:found aria-live="polite">
    En reculant de {k} : <code>{decoded}</code>
    {#if found}<br /><strong>Trouvé ! La clé était 3, celle qu’utilisait César.</strong>{/if}
  </p>
</div>

<style>
  .caesar { display: grid; gap: 0.6rem; }
  p { margin: 0; }
  code { font-size: 1rem; letter-spacing: 0.08em; word-break: break-all; }
  .wheel {
    display: grid;
    gap: 0.2rem;
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--bg);
    overflow-x: auto;
  }
  .wheel code:last-child { color: var(--accent); }
  .controls { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; }
  .controls .btn { padding: 0.3rem 0.8rem; }
  .controls label { display: flex; gap: 0.5rem; align-items: center; }
  .out {
    padding: 0.6rem 0.9rem;
    border-radius: var(--radius-sm);
    background: var(--accent-soft);
  }
  .out.found { background: var(--good-soft); color: var(--good-text); }
</style>
