<script>
  // Leçon courte avant le quiz : ce qu'est l'IA, ce qu'elle change et ne change pas.
  import Steps from '../Steps.svelte'
  import Predict from './Predict.svelte'

  let { onstart, onback } = $props()

  const same = [
    { icon: '🔗', title: 'Le nom de domaine', text: 'Une IA peut copier le logo et le style d’une banque, pas son domaine : belfius.be appartient à Belfius, point. La règle d’or des URL marche toujours.' },
    { icon: '🖥️', title: 'Les serveurs, le DNS, HTTPS', text: 'Internet fonctionne exactement comme avant. Et une IA en ligne tourne elle aussi sur les serveurs d’une entreprise : ce que tu lui écris y est envoyé.' },
    { icon: '🔑', title: 'Ce qu’on ne te demande jamais', text: 'Ta banque ne te demande toujours pas ton code par téléphone ou par e-mail, que le message soit écrit par un humain ou par une machine.' },
  ]

  const changes = [
    { icon: '✍️', title: 'Des e-mails parfaits', text: 'Fini les fautes d’orthographe et le français approximatif, dans n’importe quelle langue. Et des messages personnalisés grâce à ce que tu publies sur les réseaux sociaux.' },
    { icon: '🗣️', title: 'Des voix imitées', text: 'Quelques secondes d’enregistrement suffisent pour imiter la voix d’un proche au téléphone : « Maman, j’ai eu un accident, envoie-moi de l’argent. »' },
    { icon: '🎬', title: 'Des vidéos truquées', text: 'Une personnalité connue semble vanter un placement « miracle » : ce sont des « deepfakes », des vidéos fabriquées de toutes pièces.' },
    { icon: '💬', title: 'Des arnaques qui discutent', text: 'Des faux profils peuvent tenir une conversation pendant des semaines, avec des milliers de victimes à la fois, avant de demander de l’argent.' },
  ]
</script>

{#snippet list(items)}
  <ul class="items">
    {#each items as c}
      <li>
        <span class="icon" aria-hidden="true">{c.icon}</span>
        <div><strong>{c.title}</strong><br>{c.text}</div>
      </li>
    {/each}
  </ul>
{/snippet}

{#snippet what()}
  <p>Une IA comme ChatGPT est une <strong>machine à statistiques</strong>. On l’a construite en lui faisant « lire » des quantités gigantesques de textes : une bonne partie du web, des livres, des articles…</p>
  <p>Elle en a retenu quels mots ont l’habitude de se suivre, et dans quel contexte. Quand tu lui poses une question, elle ne fait rien d’autre que <strong>continuer le texte</strong> : ta question en est le début, et la réponse, la suite la plus <strong>probable</strong>. Essaie :</p>
  <Predict />
{/snippet}

{#snippet how()}
  <p>Une IA écrit mot par mot, mais chaque mot est choisi en tenant compte de <strong>tout ce qui précède</strong> : ta question, toute la conversation, et ce qu’elle a déjà écrit elle-même. C’est pour ça qu’une longue réponse reste cohérente du début à la fin.</p>
  <p>Elle a appris <strong>en deux temps</strong> :</p>
  <ol class="phases">
    <li><strong>Lire</strong> d’énormes quantités de textes. Elle devient un simple « compléteur de texte », capable de continuer n’importe quoi.</li>
    <li><strong>Être corrigée</strong> par des humains, qui lui montrent des milliers d’exemples de bonnes réponses et notent les siennes. C’est ce qui en fait un assistant qui répond poliment et de façon organisée, au lieu de continuer ta phrase au hasard.</li>
  </ol>
  <p><strong>Est-ce qu’elle comprend ?</strong> Pour bien deviner la suite, elle a dû saisir le sens des mots : elle sait que « voiture » et « auto » sont proches, ou à qui renvoie un « elle » dans une phrase. Les spécialistes débattent pour savoir si on peut appeler ça « comprendre ».</p>
  <p class="note">Une chose est sûre : elle ne vérifie pas si ce qu’elle dit est vrai. Elle produit du <strong>vraisemblable</strong>, pas forcément du <strong>vrai</strong>, et peut inventer un fait, un chiffre ou un numéro de téléphone avec beaucoup d’aplomb. Les IA qui créent des images ou des voix fonctionnent sur le même principe : à force d’en voir, elles apprennent à quoi elles ressemblent d’habitude.</p>
{/snippet}

{#snippet unchanged()}
  <p>Bonne nouvelle : l’IA ne change pas la façon dont internet fonctionne. Tout ce que tu as appris dans les autres modules reste vrai.</p>
  {@render list(same)}
{/snippet}

{#snippet changed()}
  <p>Ce qui change, c’est la <strong>qualité</strong> et la <strong>quantité</strong> des arnaques. Les escrocs peuvent fabriquer en quelques minutes ce qui demandait avant du temps et du talent :</p>
  {@render list(changes)}
  <p class="note">Les pirates s’en servent aussi pour aller plus vite : chercher des failles, écrire des programmes malveillants, viser plus de monde à la fois.</p>
{/snippet}

{#snippet reflexes()}
  <div class="rule">
    <p>Les vieux indices (fautes, mauvais français, photo floue) ne suffisent plus. Fie-toi à ce qu’une IA <strong>ne peut pas falsifier</strong> :</p>
    <ul>
      <li>le <strong>nom de domaine</strong> d’un lien ou d’un expéditeur ;</li>
      <li>un <strong>autre canal</strong> : raccroche et rappelle la personne sur le numéro que tu connais ;</li>
      <li>un <strong>mot de passe familial</strong>, convenu à l’avance avec tes proches, à demander en cas d’appel urgent.</li>
    </ul>
  </div>
  <p>Une voix, une vidéo ou un message très bien écrit ne prouvent plus rien. L’urgence et la demande d’argent, elles, restent le signal d’alarme.</p>
  <p class="note">Et quand tu utilises toi-même une IA : n’y colle pas tes données sensibles (mots de passe, carte d’identité, numéro de compte), et vérifie ses réponses importantes sur un site officiel.</p>
{/snippet}

<Steps
  title="Et l’IA dans tout ça ?"
  steps={[
    { title: 'L’IA, c’est quoi ?', body: what },
    { title: 'Comment construit-elle une réponse ?', body: how },
    { title: 'Ce qui ne change pas', body: unchanged },
    { title: 'Ce qui change', body: changed },
    { title: 'Les bons réflexes', body: reflexes },
  ]}
  {onstart}
  {onback}
/>

<style>
  .items {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 0.9rem;
  }
  .items li {
    display: grid;
    grid-template-columns: 2rem 1fr;
    gap: 0.5rem;
  }
  .icon { font-size: 1.4rem; }
  .phases {
    margin: 0;
    padding-left: 1.25rem;
    display: grid;
    gap: 0.4rem;
  }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule p { margin-top: 0; }
  .rule ul { margin: 0; padding-left: 1.25rem; }
  .note { color: var(--muted); margin: 0; }
</style>
