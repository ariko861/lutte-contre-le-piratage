<script>
  // Fiche d'une personnalité (ou d'un groupe, avec `plural`) : qui, ce qu'elle a fait,
  // ce qu'on lui doit, et le débat.
  let { name, when, did, owe, debate, plural = false } = $props()
</script>

<div class="portrait">
  <p class="head"><strong>{name}</strong> <span>{when}</span></p>
  <p>{did}</p>
  <p class="owe"><strong>Ce que tu {plural ? 'leur' : 'lui'} dois :</strong> {owe}</p>
  {#if debate}<p class="debate"><strong>Le débat :</strong> {debate}</p>{/if}
</div>

<style>
  .portrait {
    display: grid;
    gap: 0.6rem;
    padding: 1rem 1.25rem;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius);
  }
  p { margin: 0; }
  .head { font-size: 1.1rem; }
  .head span { color: var(--muted); font-size: 0.95rem; }
  .owe {
    padding: 0.5rem 0.8rem;
    border-radius: var(--radius-sm);
    background: var(--accent-soft);
  }
  .debate { color: var(--muted); }
</style>
