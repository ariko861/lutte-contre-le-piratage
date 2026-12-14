<script>
  // L'empreinte (SHA-256) de ce que tape le visiteur, calculée dans le navigateur.
  let text = $state('soleil')
  let hash = $state('')
  const available = !!globalThis.crypto?.subtle

  $effect(() => {
    if (!available) return
    const t = text
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)).then((buf) => {
      if (t !== text) return
      hash = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
    })
  })
</script>

<div class="hash">
  <label>
    Tape un mot (pas ton vrai mot de passe !)
    <input type="text" bind:value={text} autocomplete="off" spellcheck="false" />
  </label>
  {#if available}
    <p>Son empreinte :</p>
    <code class="print">{hash}</code>
  {:else}
    <p>Ton navigateur ne permet pas de calculer l’empreinte sur cette page.</p>
  {/if}
</div>

<style>
  .hash {
    display: grid;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
  }
  label { display: grid; gap: 0.3rem; }
  input {
    font: inherit;
    font-family: var(--mono);
    padding: 0.4rem 0.6rem;
    color: var(--text);
    background: var(--bg);
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-sm);
  }
  p { margin: 0; }
  .print {
    font-size: 0.85rem;
    overflow-wrap: anywhere;
    padding: 0.4rem 0.6rem;
    background: var(--accent-soft);
    border-radius: var(--radius-sm);
  }
</style>
