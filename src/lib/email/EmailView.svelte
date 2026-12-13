<script>
  // Affiche un e-mail comme dans une messagerie. Survoler (ou toucher) un lien affiche sa
  // vraie adresse en bas. Avec `ontoggle`, les zones deviennent cliquables (question "spot").
  let { email, zoneClass = () => '', ontoggle = null, locked = false } = $props()

  let statusUrl = $state('')
</script>

{#snippet zoned(zone, text, href, button)}
  {#if zone && ontoggle}
    <button
      class="zone {zoneClass(zone)}"
      class:as-link={href && !button}
      class:as-button={button}
      disabled={locked}
      onclick={() => { ontoggle(zone); if (href) statusUrl = href }}
      onmouseenter={() => href && (statusUrl = href)}
      onmouseleave={() => href && (statusUrl = '')}
      onfocus={() => href && (statusUrl = href)}>{text}</button>
  {:else if href}
    <!-- Lien factice : montre l'adresse, ne navigue jamais. -->
    <span
      class:as-link={!button}
      class:as-button={button}
      role="link"
      tabindex="0"
      onclick={() => (statusUrl = href)}
      onkeydown={(e) => e.key === 'Enter' && (statusUrl = href)}
      onmouseenter={() => (statusUrl = href)}
      onmouseleave={() => (statusUrl = '')}
      onfocus={() => (statusUrl = href)}>{text}</span>
  {:else}
    {text}
  {/if}
{/snippet}

<article class="mail">
  <header>
    <h3 class="subject">{email.subject}</h3>
    <div class="meta">
      <span class="label">De :</span>
      <span>{@render zoned(email.fromZone, `${email.fromName} <${email.fromAddress}>`)}</span>
      <span class="label">À :</span>
      <span>{email.to}</span>
      <span class="label">Date :</span>
      <span>{email.date}</span>
    </div>
  </header>

  <div class="body">
    {#each email.body as paragraph}
      <p>
        {#each paragraph as seg}
          {#if typeof seg === 'string'}{seg}{:else}{@render zoned(seg.zone, seg.t, seg.href, seg.button)}{/if}
        {/each}
      </p>
    {/each}
  </div>

  {#if email.attachments?.length}
    <div class="attachments">
      {#each email.attachments as a}
        <span class="file">📎 {@render zoned(a.zone, a.name)}</span>
      {/each}
    </div>
  {/if}

  <footer class="status" aria-live="polite">
    {#if statusUrl}🔗 {statusUrl}{:else}<span class="hint">Survole ou touche un lien pour voir où il mène.</span>{/if}
  </footer>
</article>

<style>
  .mail {
    border: 1px solid var(--line-strong);
    border-radius: var(--radius);
    background: var(--surface);
    overflow: hidden;
  }
  header {
    padding: 0.9rem 1.1rem;
    border-bottom: 1px solid var(--line);
    background: var(--bg);
  }
  .subject {
    margin: 0 0 0.5rem;
    font-size: 1.1rem;
  }
  .meta {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.15rem 0.6rem;
    font-size: 0.92rem;
    overflow-wrap: anywhere;
  }
  .label { color: var(--muted); }
  .body {
    padding: 0.4rem 1.1rem;
  }
  .attachments {
    padding: 0 1.1rem 0.9rem;
  }
  .file {
    display: inline-block;
    padding: 0.3rem 0.6rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    font-family: var(--mono);
    font-size: 0.9rem;
  }
  .status {
    padding: 0.4rem 1.1rem;
    border-top: 1px solid var(--line);
    background: var(--bg);
    font-family: var(--mono);
    font-size: 0.85rem;
    overflow-wrap: anywhere;
    min-height: 2rem;
  }
  .hint { font-family: system-ui, sans-serif; color: var(--muted); }

  .as-link {
    color: var(--accent);
    text-decoration: underline;
    cursor: pointer;
  }
  .as-button {
    display: inline-block;
    padding: 0.5rem 1rem;
    border-radius: var(--radius-sm);
    background: var(--accent);
    color: light-dark(#fff, #0d1520);
    font-weight: 600;
    cursor: pointer;
  }

  .zone {
    font: inherit;
    text-align: left;
    color: inherit;
    background: transparent;
    padding: 0 0.15rem;
    border: none;
    border-radius: 4px;
    outline: 1px dashed var(--line-strong);
    outline-offset: 1px;
    cursor: pointer;
  }
  .zone.as-button { outline-offset: 3px; color: light-dark(#fff, #0d1520); background: var(--accent); padding: 0.5rem 1rem; }
  .zone.as-link { color: var(--accent); }
  .zone:hover:not(:disabled) { background: var(--accent-soft); }
  .zone.as-button:hover:not(:disabled) { filter: brightness(1.1); background: var(--accent); }
  .zone:disabled { cursor: default; }
  .zone.selected { outline: 2px solid var(--accent); background: var(--accent-soft); }
  .zone.as-button.selected { outline: 3px solid var(--warn); }
  .zone.found { outline: 2px solid var(--good); background: var(--good-soft); color: var(--good-text); }
  .zone.missed { outline: 2px dashed var(--warn); }
  .zone.wrong { outline: 2px solid var(--bad); background: var(--bad-soft); color: var(--bad-text); }
</style>
