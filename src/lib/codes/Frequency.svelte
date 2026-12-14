<script>
  // Analyse de fréquence : la lettre la plus courante du message chiffré
  // cache probablement le E. On essaie, et on regarde si le texte devient lisible.
  import { shift } from './cipher.js'

  const plain = 'LES MESSAGES DE CESAR SEMBLAIENT SECRETS MAIS IL SUFFIT DE COMPTER LES LETTRES POUR LES DECHIFFRER'
  const secret = shift(plain, 7)

  const counts = {}
  for (const c of secret.replace(/[^A-Z]/g, '')) counts[c] = (counts[c] || 0) + 1
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6)
  const max = top[0][1]

  let guess = $state(null)
  // Si `guess` cache le E, la clé est l'écart entre les deux lettres.
  let k = $derived(guess && guess.charCodeAt(0) - 'E'.charCodeAt(0))
  let right = $derived(k === 7)
</script>

<div class="freq">
  <p>Message intercepté : <code>{secret}</code></p>
  <p>Les lettres les plus fréquentes de ce message. Laquelle cache le E, selon toi ?</p>

  <div class="bars" role="group" aria-label="Lettres les plus fréquentes">
    {#each top as [letter, n]}
      <button class="bar" class:on={guess === letter} aria-pressed={guess === letter} onclick={() => (guess = letter)}>
        <span class="fill" style:height="{(n / max) * 100}%"></span>
        <span class="letter">{letter}</span>
        <span class="n">{n} fois</span>
      </button>
    {/each}
  </div>

  {#if guess}
    <p class="out" class:right aria-live="polite">
      Si {guess} cache le E, la clé est {(k + 26) % 26} : <code>{shift(secret, -k)}</code>
      {#if right}<br /><strong>Lisible : le code est cassé, sans connaître la clé.</strong>{:else}<br />Illisible : essaie une autre lettre.{/if}
    </p>
  {/if}
</div>

<style>
  .freq { display: grid; gap: 0.6rem; }
  p { margin: 0; }
  code { letter-spacing: 0.06em; word-break: break-all; }
  .bars { display: flex; gap: 0.5rem; align-items: flex-end; }
  .bar {
    font: inherit;
    display: grid;
    grid-template-rows: 90px auto auto;
    align-items: end;
    justify-items: center;
    gap: 0.2rem;
    width: 3.2rem;
    padding: 0.3rem;
    border: 2px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
    color: var(--text);
    cursor: pointer;
  }
  .bar.on { border-color: var(--accent); }
  .fill {
    width: 1.4rem;
    border-radius: 4px 4px 0 0;
    background: var(--accent);
  }
  .letter { font-weight: 700; font-family: var(--mono); }
  .n { font-size: 0.75rem; color: var(--muted); }
  .out {
    padding: 0.6rem 0.9rem;
    border-radius: var(--radius-sm);
    background: var(--accent-soft);
  }
  .out.right { background: var(--good-soft); color: var(--good-text); }
</style>
