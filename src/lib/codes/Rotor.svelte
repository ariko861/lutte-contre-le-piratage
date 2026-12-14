<script>
  // Le principe d'Enigma, très simplifié : le décalage change à chaque lettre,
  // comme un rotor qui avance d'un cran. Une même lettre ne donne plus la même lettre.
  import { shift } from './cipher.js'

  let text = $state('AAAAAAAA')
  let clean = $derived(text.toUpperCase().replace(/[^A-Z]/g, ''))
  let caesar = $derived(shift(clean, 3))
  let rotor = $derived([...clean].map((c, i) => shift(c, 3 + i)).join(''))
</script>

<div class="rotor">
  <label>Tape un mot (essaie avec des lettres répétées) :
    <input bind:value={text} maxlength="20" autocomplete="off" spellcheck="false" />
  </label>
  <dl aria-live="polite">
    <dt>César (décalage fixe de 3)</dt>
    <dd><code>{caesar || '…'}</code></dd>
    <dt>Rotor (le décalage avance d’un cran à chaque lettre)</dt>
    <dd><code>{rotor || '…'}</code></dd>
  </dl>
</div>

<style>
  .rotor { display: grid; gap: 0.6rem; }
  label { display: grid; gap: 0.3rem; }
  input {
    font: inherit;
    font-family: var(--mono);
    padding: 0.4rem 0.6rem;
    color: var(--text);
    background: var(--surface);
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-sm);
    max-width: 20rem;
  }
  dl {
    margin: 0;
    display: grid;
    gap: 0.2rem;
    padding: 0.6rem 0.9rem;
    border-radius: var(--radius-sm);
    background: var(--accent-soft);
  }
  dt { font-size: 0.9rem; color: var(--muted); }
  dd { margin: 0 0 0.3rem; }
  code { font-size: 1.1rem; letter-spacing: 0.12em; }
</style>
