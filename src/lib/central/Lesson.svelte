<script>
  // Leçon courte avant le quiz : modèle décentralisé (e-mail) contre centralisé (WhatsApp).
  import Network from './Network.svelte'
  import Steps from '../Steps.svelte'

  let { onstart, onback } = $props()

  const email = {
    servers: [
      { x: 75, y: 60, label: 'Gmail', users: 3 },
      { x: 245, y: 60, label: 'Outlook', users: 3 },
      { x: 245, y: 180, label: 'Proton', users: 2 },
      { x: 75, y: 180, label: 'Ton école', users: 2 },
    ],
    links: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]],
  }
  const whatsapp = {
    servers: [{ x: 160, y: 120, label: 'Meta', users: 10 }],
  }

  const problems = [
    { icon: '🪤', title: 'Tu es captif', text: 'Impossible de partir sans perdre le contact avec tes proches : ils sont tous là-bas. Plus un service a d’utilisateurs, plus il est dur à quitter. C’est ainsi que naît un monopole.' },
    { icon: '📜', title: 'Une seule entreprise fixe les règles', text: 'Conditions d’utilisation, publicité, prix, partage de tes données : si elle les change, tu acceptes ou tu pars. Personne d’autre n’a son mot à dire.' },
    { icon: '💥', title: 'Une panne, et tout s’arrête', text: 'Le 4 octobre 2021, WhatsApp, Facebook, Instagram et Messenger se sont arrêtés pendant environ six heures, dans le monde entier. Quand un fournisseur d’e-mail tombe en panne, les autres continuent.' },
    { icon: '🌍', title: 'Pas de souveraineté', text: 'Meta est une entreprise américaine : elle obéit à la loi américaine, qui peut l’obliger à livrer des données, même celles d’Européens (le « Cloud Act »). Des pays entiers dépendent, pour communiquer, d’une entreprise sur laquelle ils n’ont aucune prise.' },
    { icon: '👁️', title: 'Tout le monde au même endroit', text: 'Le contenu des messages WhatsApp est chiffré, mais Meta sait qui parle à qui, quand et combien de fois, pour plus de deux milliards de personnes.' },
  ]
</script>

{#snippet models()}
  <p>Tes messages sont rangés sur des serveurs. Mais à qui appartiennent ces serveurs, et peux-tu en changer ? Deux modèles s’opposent.</p>
  <div class="models">
    <figure>
      <h4>✉️ L’e-mail : chacun son fournisseur</h4>
      <Network {...email} label="Quatre fournisseurs d’e-mail reliés entre eux, chacun avec ses utilisateurs." />
      <figcaption>Chaque fournisseur a ses serveurs, et tous se parlent, car ils suivent les mêmes règles publiques (un <strong>standard ouvert</strong>). Camille, chez Gmail, écrit sans problème à Ali, chez Proton. C’est comme le téléphone : un client Proximus peut appeler un client Orange.</figcaption>
    </figure>
    <figure>
      <h4>💬 WhatsApp : tout le monde chez Meta</h4>
      <Network {...whatsapp} label="Un seul serveur, celui de Meta, auquel tous les utilisateurs sont reliés." />
      <figcaption>Pour s’écrire sur WhatsApp, il faut que les deux personnes aient un compte chez <strong>Meta</strong>, l’entreprise de Facebook. Tous les messages passent par ses serveurs, et une autre appli ne peut pas s’y brancher librement.</figcaption>
    </figure>
  </div>
{/snippet}

{#snippet issues()}
  <p>Quand tout le monde dépend d’une seule entreprise :</p>
  <ul class="problems">
    {#each problems as p}
      <li>
        <span class="icon" aria-hidden="true">{p.icon}</span>
        <div><strong>{p.title}</strong><br>{p.text}</div>
      </li>
    {/each}
  </ul>
{/snippet}

{#snippet alternatives()}
  <p>L’e-mail n’est pas parfait : Gmail et Outlook en gèrent une grande partie. Mais tu peux changer de fournisseur sans perdre personne.</p>
  <p>Il existe aussi des messageries qui fonctionnent comme l’e-mail, par exemple Matrix (l’appli Element), que l’État français utilise pour sa messagerie Tchap.</p>
  <p class="note">Signal, lui, est centralisé comme WhatsApp, mais géré par une fondation sans but lucratif.</p>
{/snippet}

{#snippet questions()}
  <div class="rule">
    <ul>
      <li>Puis-je partir sans perdre mes contacts et mes données ?</li>
      <li>Qui fixe les règles, et peuvent-elles changer du jour au lendemain ?</li>
      <li>Que se passe-t-il si ce service tombe en panne, ou disparaît ?</li>
    </ul>
  </div>
{/snippet}

<Steps
  title="Centralisation : qui tient les clés ?"
  steps={[
    { title: 'Deux modèles', body: models },
    { title: 'Quels problèmes ?', body: issues },
    { title: 'Et les alternatives ?', body: alternatives },
    { title: 'Les bonnes questions avant d’adopter un service', body: questions },
  ]}
  {onstart}
  {onback}
/>

<style>
  .models {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1rem;
  }
  figure {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg);
  }
  figure h4 { margin: 0; font-size: 1.05rem; }
  figcaption { font-size: 0.95rem; }
  .problems {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 0.9rem;
  }
  .problems li {
    display: grid;
    grid-template-columns: 2rem 1fr;
    gap: 0.5rem;
  }
  .icon { font-size: 1.4rem; }
  .note { color: var(--muted); margin: 0; }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule ul { margin: 0; padding-left: 1.25rem; }
</style>
