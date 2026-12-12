<script>
  // Leçon courte avant le quiz : les indices d'un e-mail piégé.
  let { onstart, onback } = $props()

  const clues = [
    { icon: '👤', title: 'L’expéditeur', text: 'Regarde l’adresse, pas le nom affiché : « bpost » peut cacher noreply@bpost-colis-be.com. Mais attention : une adresse peut aussi être falsifiée, ou le compte d’un ami piraté.' },
    { icon: '⏰', title: 'L’urgence ou la menace', text: '« Sous 24 heures », « compte bloqué », « huissier » : la pression sert à t’empêcher de réfléchir.' },
    { icon: '🎁', title: 'L’appât', text: 'Remboursement, gain, cadeau, colis : une bonne nouvelle inattendue est suspecte.' },
    { icon: '🔗', title: 'Les liens', text: 'Survole un lien (ou appuie longuement sur téléphone) pour voir sa vraie adresse, puis applique la règle d’or du module URL.' },
    { icon: '📎', title: 'Les pièces jointes', text: 'Un fichier que tu n’attendais pas, surtout .zip, .exe ou .html, peut contenir un programme malveillant.' },
    { icon: '🔑', title: 'Les demandes sensibles', text: 'Mot de passe, code de carte, codes reçus par SMS, cartes prépayées : aucun organisme sérieux ne te les demande par e-mail.' },
  ]
</script>

<section class="card">
  <h2>Les indices d’un e-mail piégé</h2>
  <p>Un e-mail d’hameçonnage (phishing) imite un expéditeur de confiance pour te faire cliquer, payer ou donner tes codes. Il laisse presque toujours des indices.</p>

  <ul class="clues">
    {#each clues as c}
      <li>
        <span class="icon" aria-hidden="true">{c.icon}</span>
        <div><strong>{c.title}</strong><br>{c.text}</div>
      </li>
    {/each}
  </ul>

  <div class="rule">
    <h3>Le bon réflexe</h3>
    <p>En cas de doute, <strong>ne clique pas</strong>. Va toi-même sur le site officiel (en tapant l’adresse ou via tes favoris), ou appelle l’organisme ou la personne avec un numéro que tu connais déjà.</p>
    <p class="note">En Belgique, tu peux transférer un e-mail suspect à <strong>suspect@safeonweb.be</strong>.</p>
  </div>

  <div class="actions">
    <button class="btn ghost" onclick={onback}>← Retour</button>
    <button class="btn" onclick={onstart}>Je suis prêt·e, au quiz !</button>
  </div>
</section>

<style>
  .clues {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 0.9rem;
  }
  .clues li {
    display: grid;
    grid-template-columns: 2rem 1fr;
    gap: 0.5rem;
  }
  .icon { font-size: 1.4rem; }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: 12px;
    background: var(--accent-soft);
  }
  .rule h3 { margin-top: 0; }
  .note { margin-bottom: 0; }
</style>
