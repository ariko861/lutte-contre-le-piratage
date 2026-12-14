<script>
  // Leçon : comment se financent les services « gratuits », le profil publicitaire,
  // le pistage hors du service, les enchères publicitaires, les courtiers en données,
  // les risques, les nuances et ce qu'on peut faire.
  // Sources : rapport annuel 2024 de Meta (10-K) ; ICCL, « The Biggest Data Breach » (mai 2022) ;
  // Commission européenne, décision DMA contre Meta (avril 2025).
  import Steps from '../Steps.svelte'
  import Profile from './Profile.svelte'

  let { onstart, onback } = $props()

  const auction = [
    'Tu ouvres une page d’actualités. Elle contient un emplacement publicitaire vide.',
    'Le site envoie à des dizaines d’entreprises de publicité ce qu’il sait de toi : la page lue, ta ville, ton appareil, ton profil.',
    'Elles font chacune une offre, en quelques millisecondes.',
    'La plus offrante affiche sa publicité. La page finit de se charger.',
  ]

  const actions = [
    { what: 'Refuse les cookies publicitaires', how: '« Tout refuser » sur les bannières.' },
    { what: 'Coupe la localisation', how: 'dans les réglages du téléphone, pour chaque appli qui n’en a pas besoin.' },
    { what: 'Bloque les traqueurs', how: 'Firefox et Safari le font en partie d’office. Une extension comme uBlock Origin va plus loin.' },
    { what: 'Fais le tri dans tes réglages', how: 'Google (« Mon activité ») et Facebook (« Préférences publicitaires ») montrent une partie de ce qu’ils savent, et permettent d’en effacer.' },
    { what: 'Demande ton profil', how: 'avec ton droit d’accès RGPD (module « Bases de données »).' },
  ]
</script>

{#snippet whoPays()}
  <p>Un moteur de recherche, un réseau social, une messagerie : ça coûte très cher. Des centres de données, des milliers d’employés, de l’électricité. Et pourtant, tu ne paies rien. Alors qui paie ?</p>
  <p>Pour beaucoup de ces services, ce sont les <strong>publicitaires</strong>. En 2024, plus de 95 % de l’argent gagné par Meta (Facebook, Instagram, WhatsApp) venait de la publicité. Chez Google aussi, c’est la grande majorité.</p>
  <p>Ces entreprises ne te vendent rien : elles vendent aux publicitaires la possibilité de <strong>te</strong> montrer quelque chose.</p>
{/snippet}

{#snippet targeting()}
  <p>Une publicité montrée au hasard rapporte peu. Une publicité montrée à la <strong>bonne personne</strong>, au bon moment, rapporte beaucoup plus. Une poussette pour un futur parent, un crédit pour quelqu’un qui a du mal à boucler le mois.</p>
  <p>Pour savoir qui tu es, ces services observent tout ce que tu y fais : tes recherches, tes clics, tes « J’aime », les vidéos que tu regardes jusqu’au bout, l’endroit où tu te trouves. Et ils en tirent des <strong>déductions</strong>.</p>
{/snippet}

{#snippet profile()}
  <p>Suis une journée ordinaire, heure par heure, et regarde le profil se construire :</p>
  <Profile />
  <p>Tu n’as rien dit de ta santé ni de ton compte en banque. Ce sont des <strong>déductions</strong>, parfois fausses : peut-être accompagnais-tu un proche à la clinique. Mais justes ou fausses, elles servent à choisir ce qu’on te montre.</p>
{/snippet}

{#snippet everywhere()}
  <p>Le pistage ne s’arrête pas aux portes de l’appli. Beaucoup de sites contiennent des petits morceaux venus d’ailleurs : un bouton « Partager », une vidéo intégrée, un outil de statistiques, un emplacement publicitaire. Chacun prévient son propriétaire que tu es passé·e par là.</p>
  <p>Avec les <strong>cookies tiers</strong> vus dans le module « Bases de données », une même entreprise te reconnaît sur des milliers de sites. Et quand les cookies sont refusés, certaines identifient ton navigateur à ses particularités (taille d’écran, langue, polices installées…) : c’est l’<strong>empreinte du navigateur</strong>, une sorte de signalement.</p>
{/snippet}

{#snippet auction_()}
  <p>Sur beaucoup de sites, la publicité que tu vois est choisie par une <strong>enchère</strong>, au moment même où la page s’ouvre :</p>
  <ol class="steps">
    {#each auction as a}<li>{a}</li>{/each}
  </ol>
  <p>Toutes les entreprises qui ont participé ont reçu tes informations, même celles qui ont perdu l’enchère. Selon une estimation de l’ONG irlandaise ICCL (2022), les données de navigation d’un internaute européen passent ainsi en moyenne <strong>376 fois par jour</strong> dans ces enchères.</p>
{/snippet}

{#snippet brokers()}
  <p>Il existe aussi des entreprises dont c’est le métier : les <strong>courtiers en données</strong>. Tu n’as jamais entendu parler d’elles, et pourtant elles ont peut-être un dossier sur toi. Elles rassemblent des informations venues de partout (applis, cartes de fidélité, sites, listes publiques) et revendent des profils : « jeunes parents de la région de Liège », « personnes intéressées par un crédit ».</p>
  <p class="note">Le RGPD les oblige à te prévenir et à respecter tes droits, mais ce marché reste difficile à contrôler : les données passent de main en main, souvent loin de l’Europe.</p>
{/snippet}

{#snippet risks()}
  <p>Voir une publicité pour des chaussures, ce n’est pas bien grave. Mais ces profils posent de vrais problèmes :</p>
  <ul class="list">
    <li><strong>Des informations sensibles</strong> : santé, finances, religion, orientation sexuelle, opinions… peuvent être devinées sans que tu les aies jamais données.</li>
    <li><strong>Des personnes fragiles visées</strong> : des crédits chers proposés à ceux qui ont des difficultés, des jeux d’argent à ceux qui ont du mal à s’arrêter.</li>
    <li><strong>La politique</strong> : en 2018, on apprend que la société Cambridge Analytica a récupéré les données de jusqu’à 87 millions d’utilisateurs de Facebook pour cibler des messages politiques.</li>
    <li><strong>Ton temps</strong> : plus tu restes, plus on te montre de publicités. Les applis sont conçues pour te retenir : fil sans fin, vidéos qui s’enchaînent, notifications.</li>
  </ul>
{/snippet}

{#snippet nuance()}
  <p>On entend souvent : « Si c’est gratuit, c’est toi le produit. » C’est souvent vrai, mais pas toujours.</p>
  <ul class="list">
    <li><strong>Des gratuits sans pistage</strong> : Wikipédia vit de dons, beaucoup de logiciels libres de bénévoles et d’entreprises, les services publics de nos impôts. Ce site-ci ne te piste pas non plus.</li>
    <li><strong>Des payants qui pistent</strong> : télévisions connectées, voitures, certaines applis payantes collectent aussi tes données.</li>
  </ul>
  <p>Depuis fin 2023, en Europe, Meta propose de payer un abonnement pour ne plus voir de publicité. En 2025, la Commission européenne lui a infligé 200 millions d’euros d’amende : choisir entre « payer » et « être pisté » n’était pas un vrai choix. La question reste débattue : combien vaut ta vie privée ?</p>
{/snippet}

{#snippet todo()}
  <p>Impossible de disparaître complètement, mais tu peux beaucoup réduire ce qu’on sait de toi :</p>
  <ul class="list">
    {#each actions as a}<li><strong>{a.what}</strong> : {a.how}</li>{/each}
  </ul>
  <p class="note">Et avant d’installer une appli gratuite, pose-toi la question : comment gagne-t-elle de l’argent ?</p>
{/snippet}

{#snippet remember()}
  <div class="rule">
    <ul>
      <li>Beaucoup de services gratuits sont payés par la <strong>publicité ciblée</strong>, qui a besoin de ton profil.</li>
      <li>Ce profil vient de ce que tu fais, sur l’appli et ailleurs, et de <strong>déductions</strong>, parfois très intimes, parfois fausses.</li>
      <li>Tu peux en limiter une bonne partie : refuser les cookies, couper la localisation, bloquer les traqueurs, demander ton profil.</li>
    </ul>
  </div>
  <p>Gratuit ne veut pas dire mauvais, ni payant honnête : la bonne question est toujours « qui paie, et avec quoi ? ».</p>
{/snippet}

<Steps
  title="Le « gratuit » et tes données"
  steps={[
    { title: 'Gratuit, mais qui paie ?', body: whoPays },
    { title: 'La publicité ciblée', body: targeting },
    { title: 'Un profil qui se construit', body: profile },
    { title: 'Suivi·e de site en site', body: everywhere },
    { title: 'Une enchère à chaque page', body: auction_ },
    { title: 'Les courtiers en données', body: brokers },
    { title: 'Où est le problème ?', body: risks },
    { title: '« Si c’est gratuit, c’est toi le produit » ?', body: nuance },
    { title: 'Ce que tu peux faire', body: todo },
    { title: 'À retenir', body: remember },
  ]}
  {onstart}
  {onback}
/>

<style>
  .list, .steps {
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
  .rule ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.4rem; }
  .note { color: var(--muted); margin: 0; }
</style>
