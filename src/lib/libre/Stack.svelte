<script>
  // Schéma : les couches qu'on traverse pour lire un article sur un site WordPress.
  // On ouvre chaque couche pour découvrir la brique open source qui s'y cache.
  const layers = [
    { icon: '📱', name: 'Ton téléphone', brick: 'Android', text: 'La base d’Android est open source, et son cœur est Linux. Les applis de Google qu’on y ajoute, elles, ne le sont pas.' },
    { icon: '🌐', name: 'Ton navigateur', brick: 'Firefox, Chromium, WebKit', text: 'Firefox est open source. Chrome, Edge, Brave et Opera sont construits sur Chromium, et Safari sur WebKit : deux moteurs open source.' },
    { icon: '🔒', name: 'Le cadenas HTTPS', brick: 'OpenSSL', text: 'Côté serveur, le chiffrement de la connexion est très souvent assuré par OpenSSL, open source lui aussi.' },
    { icon: '🖥️', name: 'Le serveur web', brick: 'nginx, Apache', text: 'Le programme qui reçoit ta demande et renvoie la page. Ces deux-là font tourner une grande partie des sites du monde.' },
    { icon: '📝', name: 'Le site lui-même', brick: 'WordPress', text: 'Le logiciel qui gère les articles, les pages et les comptes. Il est utilisé par une énorme quantité de sites, du blog au journal.' },
    { icon: '🐘', name: 'Le langage du site', brick: 'PHP', text: 'WordPress est écrit en PHP. C’est PHP qui exécute son code, à chaque visite, pour fabriquer la page.' },
    { icon: '🗄️', name: 'La base de données', brick: 'MySQL, MariaDB', text: 'Là où sont rangés les articles, les commentaires et les comptes des utilisateurs.' },
    { icon: '🐧', name: 'Le système du serveur', brick: 'Linux', text: 'Sous tout le reste, le serveur fait tourner un système d’exploitation : très souvent, c’est Linux.' },
  ]

  let open = $state(0)
</script>

<figure class="stack">
  <ol>
    {#each layers as l, i}
      <li>
        <button class="layer" aria-expanded={open === i} onclick={() => (open = open === i ? -1 : i)}>
          <span class="icon" aria-hidden="true">{l.icon}</span>
          <span class="name">{l.name}</span>
          <span class="brick">🧱 {l.brick}</span>
        </button>
        {#if open === i}<p class="text">{l.text}</p>{/if}
      </li>
    {/each}
  </ol>
  <figcaption>De ton écran jusqu’au fond du serveur. Clique sur une couche pour l’ouvrir.</figcaption>
</figure>

<style>
  .stack {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.4rem;
  }
  .layer {
    font: inherit;
    width: 100%;
    display: grid;
    grid-template-columns: 2rem 1fr;
    align-items: center;
    gap: 0 0.5rem;
    padding: 0.5rem 0.75rem;
    border: 2px solid var(--line-strong);
    border-radius: var(--radius-sm);
    background: var(--surface);
    color: var(--text);
    text-align: left;
    cursor: pointer;
  }
  .layer:hover { border-color: var(--accent); }
  .layer[aria-expanded='true'] {
    border-color: var(--accent);
    background: var(--accent-soft);
  }
  .icon { font-size: 1.3rem; grid-row: span 2; }
  .name { font-weight: 600; }
  .brick {
    font-size: 0.9rem;
    color: var(--muted);
  }
  .text { margin: 0.4rem 0.75rem 0.2rem; }
  figcaption { font-size: 0.85rem; color: var(--muted); }
</style>
