<script>
  // Leçon courte avant le quiz : l'anatomie d'une URL.
  let { onstart, onback } = $props()

  const parts = [
    { t: 'https://', k: 'proto', label: 'Protocole', desc: '« https » : la connexion est chiffrée. Ça ne garantit pas que le site est honnête.' },
    { t: 'www.', k: 'sub', label: 'Sous-domaine', desc: 'Choisi librement par le propriétaire du domaine. Il peut contenir n’importe quel mot, même « paypal ».' },
    { t: 'exemple', k: 'name', label: 'Nom', desc: 'Le nom acheté par le propriétaire du site.' },
    { t: '.be', k: 'tld', label: 'Extension', desc: 'L’extension : .be, .com, .fr, .shop…' },
    { t: '/boutique/panier', k: 'path', label: 'Chemin', desc: 'La page dans le site. Peut contenir n’importe quel texte.' },
    { t: '?promo=noel', k: 'query', label: 'Paramètres', desc: 'Des informations envoyées au site. Ce n’est jamais une destination.' },
  ]
</script>

<section class="card">
  <h2>Anatomie d’une adresse web</h2>
  <p>Une adresse web (URL) se compose de plusieurs morceaux. Un seul compte vraiment : le <strong>nom de domaine</strong>, c’est-à-dire le <em>nom + l’extension</em>. Il dit à qui appartient le site.</p>

  <div class="urlbar">
    {#each parts as p}<span class="k-{p.k}">{p.t}</span>{/each}
  </div>

  <dl class="legend">
    {#each parts as p}
      <div>
        <dt><span class="dot k-{p.k}"></span>{p.label}</dt>
        <dd>{p.desc}</dd>
      </div>
    {/each}
  </dl>

  <div class="rule">
    <h3>La règle d’or</h3>
    <p>Trouve le <strong>premier « / »</strong> après <code>https://</code>, puis lis vers la <strong>gauche</strong> : les deux derniers morceaux (nom + extension) forment le vrai domaine.</p>
    <p class="example"><code>https://paypal.com.<mark>securite-compte.net</mark>/login</code><br>→ le site appartient à <strong>securite-compte.net</strong>, pas à PayPal.</p>
    <p class="note">Attention aussi au « @ » : tout ce qui est écrit devant est ignoré par le navigateur.</p>
  </div>

  <div class="actions">
    <button class="btn ghost" onclick={onback}>← Retour</button>
    <button class="btn" onclick={onstart}>Je suis prêt·e, au quiz !</button>
  </div>
</section>

<style>
  .urlbar {
    padding: 0.75rem 1rem;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: var(--surface);
    font-family: var(--mono);
    font-size: clamp(0.95rem, 2.6vw, 1.2rem);
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .legend {
    display: grid;
    gap: 0.5rem;
    margin: 0;
  }
  .legend div {
    display: grid;
    grid-template-columns: 9rem 1fr;
    gap: 0.75rem;
  }
  @media (width < 560px) {
    .legend div { grid-template-columns: 1fr; gap: 0; }
  }
  dt { font-weight: 600; }
  dd { margin: 0; color: var(--muted); }
  .dot {
    display: inline-block;
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 50%;
    margin-right: 0.4rem;
    background: currentColor;
  }
  .k-proto { color: var(--c-proto); }
  .k-sub { color: var(--c-sub); }
  .k-name, .k-tld { color: var(--c-domain); }
  .k-tld { text-decoration: underline dotted; }
  .k-path { color: var(--c-path); }
  .k-query { color: var(--c-query); }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: 12px;
    background: var(--accent-soft);
  }
  .rule h3 { margin-top: 0; }
  mark {
    background: var(--good-soft);
    color: var(--good-text);
    font-weight: 700;
    padding: 0 0.15rem;
    border-radius: 4px;
  }
  .example code { overflow-wrap: anywhere; }
  .note { color: var(--muted); margin-bottom: 0; }
</style>
