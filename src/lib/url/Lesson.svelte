<script>
  // Leçon courte avant le quiz : l'anatomie d'une URL.
  import Steps from '../Steps.svelte'

  let { onstart, onback } = $props()

  const parts = [
    { t: 'https://', k: 'proto', label: 'Protocole', desc: '« https » : la connexion est chiffrée. Ça ne garantit pas que le site est honnête.' },
    { t: 'www.', k: 'sub' },
    { t: 'exemple', k: 'name' },
    { t: '.be', k: 'tld' },
    { t: '/boutique/panier', k: 'path', label: 'Chemin', desc: 'La page dans le site. Peut contenir n’importe quel texte.' },
    { t: '?promo=noel', k: 'query', label: 'Paramètres', desc: 'Des informations envoyées au site. Ce n’est jamais une destination.' },
  ]
  const rest = parts.filter((p) => p.desc)

  // Morceaux d'un nom de site, séparés par les points ; les deux derniers forment le domaine.
  const pieces = (host) =>
    host.split('.').map((t, n, all) => ({ t, k: n >= all.length - 2 ? 'domain' : 'sub' }))
</script>

{#snippet urlbar()}
  <div class="urlbar">
    {#each parts as p}<span class="k-{p.k}">{p.t}</span>{/each}
  </div>
{/snippet}

{#snippet host(name)}
  <div class="host" aria-label={name}>
    {#each pieces(name) as p, n}
      <span class="grp" aria-hidden="true"><span class="piece {p.k}">{p.t}</span>{#if n < pieces(name).length - 1}<span class="sep">.</span>{/if}</span>
    {/each}
  </div>
{/snippet}

{#snippet intro()}
  <p>Une adresse web (URL) se compose de plusieurs morceaux, comme celle-ci :</p>
  {@render urlbar()}
  <p>Un seul morceau compte vraiment pour savoir à qui appartient le site : le <strong>nom de domaine</strong>, ici <strong>exemple.be</strong>. Voyons comment le repérer.</p>
{/snippet}

{#snippet dots()}
  <p>Prends le nom du site, entre <code>https://</code> et le premier <code>/</code>. Le <strong>point « . »</strong> y sert de séparateur, comme l’espace entre les mots d’une phrase :</p>
  {@render host('www.exemple.be')}
  <p>Ce nom se lit de <strong>droite à gauche</strong> :</p>
  <ul class="read">
    <li><code>be</code> : l’extension, tout à droite (.be, .com, .fr, .shop…) ;</li>
    <li><code>exemple</code> : le nom, juste avant le point. <strong>Nom + extension = le domaine</strong> (en vert) : c’est le propriétaire du site.</li>
    <li><code>www</code> : tout ce qui est encore plus à gauche, ce sont des <strong>sous-domaines</strong> (en violet). Le propriétaire les choisit librement et peut en ajouter autant qu’il veut.</li>
  </ul>
  <p>Les escrocs en profitent. Découpons cette adresse aux points :</p>
  {@render host('paypal.com.securite-compte.net')}
  <p>Les deux derniers morceaux sont <strong>securite-compte</strong> et <strong>net</strong> : le site appartient à <strong>securite-compte.net</strong>. « paypal » et « com » ne sont que des sous-domaines, des mots choisis par l’escroc.</p>
  <p class="note">Le tiret « - » ne sépare rien : <code>securite-compte</code> est un seul morceau.</p>
{/snippet}

{#snippet others()}
  <p>Autour du nom du site, on trouve d’autres morceaux. Aucun ne dit à qui appartient le site.</p>
  {@render urlbar()}
  <dl class="legend">
    {#each rest as p}
      <div>
        <dt><span class="dot k-{p.k}"></span>{p.label}</dt>
        <dd>{p.desc}</dd>
      </div>
    {/each}
  </dl>
{/snippet}

{#snippet rule()}
  <div class="rule">
    <p>Trouve le <strong>premier « / »</strong> après <code>https://</code>, puis lis vers la <strong>gauche</strong> : les deux derniers morceaux, séparés par un point, forment le vrai domaine.</p>
    <p class="example"><code>https://paypal.com.<mark>securite-compte.net</mark>/login</code><br>→ le site appartient à <strong>securite-compte.net</strong>, pas à PayPal.</p>
  </div>
  <p class="note">Attention aussi au « @ » : tout ce qui est écrit devant est ignoré par le navigateur.</p>
{/snippet}

<Steps
  title="Anatomie d’une adresse web"
  steps={[
    { title: 'Une adresse en morceaux', body: intro },
    { title: 'Le point sépare les morceaux', body: dots },
    { title: 'Le reste de l’adresse', body: others },
    { title: 'La règle d’or', body: rule },
  ]}
  {onstart}
  {onback}
/>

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
  .host {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.25rem;
    font-family: var(--mono);
    font-size: clamp(0.95rem, 2.6vw, 1.2rem);
    font-weight: 600;
  }
  .grp {
    display: inline-flex;
    align-items: baseline;
    gap: 0.25rem;
    white-space: nowrap;
  }
  .piece {
    padding: 0.2rem 0.55rem;
    border: 2px solid currentColor;
    border-radius: var(--radius-sm);
  }
  .piece.sub { color: var(--c-sub); }
  .piece.domain { color: var(--c-domain); background: var(--good-soft); }
  .sep {
    font-size: 1.6em;
    line-height: 1;
    color: var(--accent);
  }
  .read {
    margin: 0;
    padding-left: 1.25rem;
    display: grid;
    gap: 0.4rem;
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
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule p:first-child { margin-top: 0; }
  .rule p:last-child { margin-bottom: 0; }
  mark {
    background: var(--good-soft);
    color: var(--good-text);
    font-weight: 700;
    padding: 0 0.15rem;
    border-radius: 4px;
  }
  .example code { overflow-wrap: anywhere; }
  .note { color: var(--muted); margin: 0; }
</style>
