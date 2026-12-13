<script>
  // Leçon courte avant le quiz : ce qu'est un serveur, le trajet d'une page web,
  // et ce que protège HTTPS.
  import ServerDialog from './ServerDialog.svelte'
  import Steps from '../Steps.svelte'

  let { onstart, onback } = $props()

  const journey = [
    { icon: '⌨️', title: 'Tu tapes bpost.be', text: 'Ton navigateur doit d’abord savoir où se trouve ce site.' },
    { icon: '📖', title: 'Le DNS trouve l’adresse IP', text: 'Le DNS est l’annuaire d’internet : il traduit le nom bpost.be en un numéro, l’adresse IP, qui ressemble à 203.0.113.10. C’est ce numéro qui dit où livrer les données.' },
    { icon: '🛣️', title: 'La demande voyage', text: 'Elle passe par ta box, ton fournisseur d’accès, puis de routeur en routeur jusqu’au serveur du site. Chacun de ces intermédiaires la voit passer.' },
    { icon: '🖥️', title: 'Le serveur répond', text: 'Il renvoie la page par le même chemin, et ton navigateur l’affiche. Le tout prend souvent moins d’une seconde.' },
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
{/snippet}

{#snippet remember()}
  <div class="rule">
    <p>Le cadenas veut dire <strong>« conversation chiffrée »</strong>, pas <strong>« site honnête »</strong> : un site d’arnaque peut avoir le sien en quelques minutes.</p>
    <p>Ne tape jamais un mot de passe sur un site en <code>http://</code>, et si le navigateur affiche <strong>« Votre connexion n’est pas privée »</strong>, ne continue pas.</p>
  </div>
  <p class="note">Ton adresse IP n’est pas un secret : un message qui te l’affiche en disant « vous êtes piraté » est une arnaque.</p>
{/snippet}

<Steps
  title="Comment fonctionne internet"
  steps={[
    { title: 'Un serveur, c’est quoi ?', body: server },
    { title: 'Le voyage d’une page web', body: trip },
    { title: 'Le « s » de https et le cadenas 🔒', body: https },
    { title: 'À retenir', body: remember },
  ]}
  {onstart}
  {onback}
/>

<style>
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
