<script>
  // Leçon courte avant le quiz : les indices d'un e-mail piégé.
  import Steps from '../Steps.svelte'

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

{#snippet list(items)}
  <ul class="clues">
    {#each items as c}
      <li>
        <span class="icon" aria-hidden="true">{c.icon}</span>
        <div><strong>{c.title}</strong><br>{c.text}</div>
      </li>
    {/each}
  </ul>
{/snippet}

{#snippet who()}
  <p>Un e-mail d’hameçonnage (phishing) imite un expéditeur de confiance pour te faire cliquer, payer ou donner tes codes. Il laisse presque toujours des indices. Les premiers sont dans le ton du message :</p>
  {@render list(clues.slice(0, 3))}
{/snippet}

{#snippet asks()}
  <p>Les autres indices sont dans ce que l’e-mail te pousse à faire :</p>
  {@render list(clues.slice(3))}
{/snippet}

{#snippet reflex()}
  <div class="rule">
    <p>En cas de doute, <strong>ne clique pas</strong>. Va toi-même sur le site officiel (en tapant l’adresse ou via tes favoris), ou appelle l’organisme ou la personne avec un numéro que tu connais déjà.</p>
  </div>
  <p class="note">En Belgique, tu peux transférer un e-mail suspect à <strong>suspect@safeonweb.be</strong>.</p>
{/snippet}

{#snippet clicked()}
  <p>Pas de panique : en général, ouvrir la page ne suffit pas à pirater ton appareil, tant que ton navigateur et ton système sont à jour. Le vrai danger, c’est ce que la page te pousse à faire ensuite :</p>
  <ul class="dangers">
    <li>taper un mot de passe, un code ou tes données bancaires ;</li>
    <li>ouvrir un fichier qu’elle t’a fait télécharger ;</li>
    <li>cliquer sur « Autoriser les notifications » ;</li>
    <li>suivre des instructions pour « prouver que tu n’es pas un robot », comme copier-coller une commande sur ton ordinateur.</li>
  </ul>
  <p>Le clic n’est pas sans effet pour autant : le lien contient souvent un code qui t’identifie. En cliquant, tu confirmes à l’escroc que ton adresse est active et que tu mords à l’hameçon. Attends-toi à recevoir d’autres arnaques.</p>
  <p class="note">Aller voir la page peut même t’apprendre quelque chose : une fausse page de connexion confirme l’arnaque. Si tu le fais, regarde sans rien taper ni télécharger, puis ferme l’onglet.</p>
{/snippet}

<Steps
  title="Les indices d’un e-mail piégé"
  steps={[
    { title: 'Qui écrit, et sur quel ton ?', body: who },
    { title: 'Que te demande l’e-mail ?', body: asks },
    { title: 'Le bon réflexe', body: reflex },
    { title: 'Et si j’ai cliqué ?', body: clicked },
  ]}
  {onstart}
  {onback}
/>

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
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule p { margin: 0; }
  .dangers { margin: 0; padding-left: 1.25rem; }
  .note { color: var(--muted); margin: 0; }
</style>
