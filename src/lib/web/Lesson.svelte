<script>
  // Leçon courte avant le quiz : ce qu'est un serveur, le trajet d'une page web,
  // ce que protège HTTPS, et comment un cookie permet au serveur de se souvenir de toi.
  import ServerDialog from './ServerDialog.svelte'
  import Steps from '../Steps.svelte'

  let { onstart, onback } = $props()

  const journey = [
    { icon: '⌨️', title: 'Tu tapes bpost.be', text: 'Ton navigateur doit d’abord savoir où se trouve ce site.' },
    { icon: '📖', title: 'Le DNS trouve l’adresse IP', text: 'Le DNS est l’annuaire d’internet : il traduit le nom bpost.be en un numéro, l’adresse IP, qui ressemble à 203.0.113.10. C’est ce numéro qui dit où livrer les données.' },
    { icon: '🛣️', title: 'La demande voyage', text: 'Elle passe par ta box, ton fournisseur d’accès, puis de routeur en routeur jusqu’au serveur du site. Chacun de ces intermédiaires la voit passer.' },
    { icon: '🖥️', title: 'Le serveur répond', text: 'Il renvoie la page par le même chemin, et ton navigateur l’affiche. Le tout prend souvent moins d’une seconde.' },
  ]

  // Un échange avec une boutique : le cookie sert de badge
  const badge = [
    { you: 'Voici mon e-mail et mon mot de passe.', server: 'C’est bon. Garde ce badge : session=8f3a2c.' },
    { you: 'Montre-moi mes commandes. 🎫 session=8f3a2c', server: 'Ah, c’est toi ! Voici tes commandes.' },
    { you: 'Montre-moi mes commandes.', server: 'Qui es-tu ? Connecte-toi d’abord.', note: 'Sans le badge' },
  ]

  const visibility = [
    { what: 'Le nom du site (ing.be)', http: true, https: true },
    { what: 'Ton adresse IP', http: true, https: true },
    { what: 'La page exacte que tu lis', http: true, https: false },
    { what: 'Tes mots de passe, messages, montants', http: true, https: false },
  ]
</script>

{#snippet server()}
  <p>Un <strong>serveur</strong> est un ordinateur allumé jour et nuit, souvent rangé avec des milliers d’autres dans un centre de données. Son travail : attendre des questions et y répondre.</p>
  <p>Ton téléphone ou ton ordinateur, lui, est le <strong>client</strong> : c’est lui qui pose la question. Ouvrir un site, consulter tes e-mails, regarder la météo : à chaque fois, ton appareil interroge un serveur et affiche sa réponse.</p>
  <ServerDialog />
  <p class="note">Une appli n’est souvent qu’une fenêtre : tes e-mails, tes messages, tes photos en ligne sont rangés sur le serveur, pas dans ton téléphone. Celui qui possède le serveur garde donc tes données.</p>
{/snippet}

{#snippet trip()}
  <p>Mais comment ta question trouve-t-elle le bon serveur ? Voici le trajet.</p>
  <ol class="journey">
    {#each journey as s}
      <li>
        <span class="icon" aria-hidden="true">{s.icon}</span>
        <div><strong>{s.title}</strong><br>{s.text}</div>
      </li>
    {/each}
  </ol>
{/snippet}

{#snippet https()}
  <p>Avec <code>https://</code>, ce que tu échanges avec le site est <strong>chiffré</strong> : les intermédiaires voient passer une enveloppe fermée. Avec <code>http://</code>, c’est une carte postale que tout le monde peut lire.</p>
  <table>
    <caption>Sur un Wi-Fi public, qu’est-ce que le réseau peut voir ?</caption>
    <thead>
      <tr><th scope="col"></th><th scope="col"><code>http://</code></th><th scope="col"><code>https://</code></th></tr>
    </thead>
    <tbody>
      {#each visibility as v}
        <tr>
          <th scope="row">{v.what}</th>
          <td class:seen={v.http}>{v.http ? '👁️ Visible' : '🔒 Caché'}</td>
          <td class:seen={v.https}>{v.https ? '👁️ Visible' : '🔒 Caché'}</td>
        </tr>
      {/each}
    </tbody>
  </table>
  <p class="note">À côté de l’adresse, Firefox et Safari affichent un cadenas 🔒 pour les sites en <code>https://</code>. Chrome l’a remplacé en 2023 par une icône de réglages : trop de gens prenaient le cadenas pour un gage de confiance.</p>
{/snippet}

{#snippet cookies()}
  <p>Un serveur a une mémoire de poisson rouge : chaque demande arrive seule, il ne sait pas que c’est toi qui viens de te connecter. Pour se souvenir de toi, il te donne un <strong>cookie</strong> : un petit texte que ton navigateur garde, et qu’il lui présente à chaque nouvelle demande, comme un badge.</p>
  <ol class="badge">
    {#each badge as b}
      <li>
        {#if b.note}<p class="tag">{b.note}</p>{/if}
        <p><span aria-hidden="true">🧑</span> <strong>Toi :</strong> « {b.you} »</p>
        <p><span aria-hidden="true">🖥️</span> <strong>Serveur :</strong> « {b.server} »</p>
      </li>
    {/each}
  </ol>
  <p>C’est grâce aux cookies que tu restes connecté·e, que ton panier ne se vide pas, que le site se souvient de ta langue.</p>
  <p class="note">Qui vole ton badge entre à ta place, sans mot de passe. C’est une raison de plus pour le <code>https://</code>, qui protège le badge en route, et pour cliquer sur « Se déconnecter » sur un ordinateur partagé.</p>
{/snippet}

{#snippet remember()}
  <div class="rule">
    <p><code>https://</code> (et le cadenas, dans les navigateurs qui l’affichent) veut dire <strong>« conversation chiffrée »</strong>, pas <strong>« site honnête »</strong> : un site d’arnaque peut l’avoir en quelques minutes.</p>
    <p>Ne tape jamais un mot de passe sur un site en <code>http://</code>, et si le navigateur affiche <strong>« Votre connexion n’est pas privée »</strong>, ne continue pas.</p>
  </div>
  <p class="note">Ton adresse IP n’est pas un secret : un message qui te l’affiche en disant « vous êtes piraté » est une arnaque.</p>
{/snippet}

<Steps
  title="Comment fonctionne internet"
  steps={[
    { title: 'Un serveur, c’est quoi ?', body: server },
    { title: 'Le voyage d’une page web', body: trip },
    { title: 'Le « s » de https', body: https },
    { title: 'Les cookies : comment un site se souvient de toi', body: cookies },
    { title: 'À retenir', body: remember },
  ]}
  {onstart}
  {onback}
/>

<style>
  .badge {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.5rem;
  }
  .badge li {
    padding: 0.5rem 0.8rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
  }
  .badge p { margin: 0; }
  .badge .tag { font-size: 0.85rem; color: var(--warn); font-weight: 700; }
  .journey {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 0.9rem;
  }
  .journey li {
    display: grid;
    grid-template-columns: 2rem 1fr;
    gap: 0.5rem;
  }
  .icon { font-size: 1.4rem; }
  table {
    border-collapse: collapse;
    width: 100%;
  }
  caption {
    text-align: left;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  th, td {
    padding: 0.5rem 0.6rem;
    border-bottom: 1px solid var(--line);
  }
  tbody th {
    text-align: left;
    font-weight: normal;
  }
  td {
    text-align: center;
    white-space: nowrap;
    color: var(--good-text);
  }
  td.seen { color: var(--bad-text); }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule p:first-child { margin-top: 0; }
  .rule p:last-child { margin-bottom: 0; }
  .note { color: var(--muted); margin: 0; }
</style>
