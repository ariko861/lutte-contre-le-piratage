<script>
  // Leçon : les bases de données (où vivent les données d'un compte), les fuites,
  // et le RGPD (règles imposées aux entreprises, droits des personnes).
  // Sources RGPD : règlement (UE) 2016/679, art. 7, 12, 15 à 17, 21, 33, 34 et 83 ;
  // autoriteprotectiondonnees.be. Cookies : directive 2002/58/CE (« ePrivacy »), art. 5.3,
  // et l'arrêt Planet49 de la Cour de justice de l'UE (2019) sur les cases précochées.
  import Steps from '../Steps.svelte'
  import Table from './Table.svelte'

  let { onstart, onback } = $props()

  const rights = [
    { name: 'Droit d’accès', text: 'savoir si une entreprise a des données sur toi, lesquelles, d’où elles viennent et ce qu’elle en fait. Et en recevoir une copie, gratuitement.' },
    { name: 'Droit de rectification', text: 'faire corriger une donnée fausse.' },
    { name: 'Droit à l’effacement', text: 'faire supprimer tes données, quand elle n’a plus de raison valable de les garder.' },
    { name: 'Droit d’opposition', text: 'refuser qu’on utilise tes données pour te démarcher (publicité, prospection). Là, elle doit s’arrêter.' },
  ]
</script>

{#snippet account()}
  <p>Quand tu crées un compte chez bpost, ta banque ou une boutique en ligne, tu remplis un formulaire : nom, adresse, e-mail, mot de passe. Où vont ces informations ?</p>
  <p>Elles partent sur le <strong>serveur</strong> de l’entreprise, et elles sont rangées dans une <strong>base de données</strong> : un énorme classeur, bien ordonné, où chaque client a sa fiche.</p>
  <p class="note">C’est l’inverse du module « Comment marche ce site ? », où ton score reste dans ton navigateur. Ici, tes données sont chez quelqu’un d’autre.</p>
{/snippet}

{#snippet table()}
  <p>Une base de données ressemble à un tableur. Elle est faite de <strong>tables</strong> : une ligne par client, une colonne par information. Pour lui parler, on utilise souvent un langage appelé <strong>SQL</strong>. Pose-lui une question :</p>
  <Table />
  <p class="note"><code>SELECT</code> veut dire « choisis », <code>FROM</code> « dans » et <code>WHERE</code> « où ». La base répond en une fraction de seconde, qu’il y ait 6 clients ou 6 millions.</p>
{/snippet}

{#snippet everywhere()}
  <p>C’est grâce à cette base que ta banque te reconnaît, que tu te connectes depuis ton téléphone ou ton ordinateur : tes données ne sont pas dans l’appareil, elles sont sur le serveur.</p>
  <p>Elle contient bien plus que ce que tu as tapé : tes achats, tes connexions, l’heure et le lieu de tes paiements… Pour un site qui vit de la publicité, cette base, c’est le trésor : elle sert à dresser ton <strong>profil</strong> (âge, goûts, habitudes) pour mieux te cibler.</p>
{/snippet}

{#snippet leak()}
  <p>Une base de données qui contient des millions de fiches attire forcément les pirates. Quand l’un d’eux parvient à la copier, c’est une <strong>fuite de données</strong>. Quelques exemples connus :</p>
  <ul class="cases">
    <li><strong>2012, LinkedIn</strong> : les mots de passe de plus de 100 millions de comptes sont volés. Ils étaient mal protégés, la plupart ont été retrouvés.</li>
    <li><strong>2021, Facebook</strong> : les noms et numéros de téléphone de 533 millions d’utilisateurs sont publiés en ligne, gratuitement.</li>
  </ul>
  <p>Une fuite peut toucher n’importe quelle entreprise, grande ou petite : une boutique en ligne, une salle de sport, un club, une administration.</p>
{/snippet}

{#snippet after()}
  <p>Que font les pirates d’une base volée ?</p>
  <ul class="cases">
    <li><strong>Des arnaques sur mesure</strong> : un faux e-mail qui connaît ton nom, ton adresse et ta dernière commande est beaucoup plus convaincant.</li>
    <li><strong>Des essais de mots de passe</strong> : ils tentent ton e-mail et ton mot de passe volé sur d’autres sites. Si tu utilises le même partout, toutes les portes s’ouvrent. On en parle dans le module « Mots de passe ».</li>
    <li><strong>La revente</strong> : les bases volées s’échangent et se vendent entre pirates.</li>
  </ul>
  <p class="note">Le site <strong>haveibeenpwned.com</strong> (en anglais) te dit si ton adresse e-mail apparaît dans une fuite connue, et laquelle.</p>
{/snippet}

{#snippet rgpd()}
  <p>Depuis 2018, en Belgique comme dans toute l’Union européenne, une loi encadre ce que les entreprises et les administrations font de tes données : le <strong>RGPD</strong>, le règlement général sur la protection des données. Elles doivent notamment :</p>
  <ul class="cases">
    <li>avoir une <strong>raison valable</strong> de collecter chaque donnée (ton accord, un contrat, une obligation légale…) et te dire laquelle ;</li>
    <li>ne demander que ce qui est <strong>nécessaire</strong> : une boutique n’a pas besoin de ta date de naissance pour te livrer ;</li>
    <li><strong>protéger</strong> leurs bases, et signaler une fuite à l’autorité dans les 72 heures. Si la fuite te met en danger, elles doivent aussi te prévenir.</li>
  </ul>
  <p class="note">Une entreprise qui ne respecte pas le RGPD risque une amende jusqu’à 20 millions d’euros, ou 4 % de son chiffre d’affaires mondial. En 2023, Meta (Facebook) a écopé de 1,2 milliard d’euros.</p>
{/snippet}

{#snippet cookies()}
  <p>La bannière « Accepter les cookies ? » est l’exemple le plus visible de « ton accord ». Rappel : un cookie est un badge que ton navigateur présente au site à chaque visite (module « Comment fonctionne internet »).</p>
  <ul class="cases">
    <li><strong>Les cookies nécessaires</strong> (rester connecté·e, garder ton panier) n’ont pas besoin de ton accord.</li>
    <li><strong>Les autres</strong>, pour mesurer l’audience ou cibler la publicité, en ont besoin. Ce sont eux que la bannière te demande.</li>
  </ul>
  <p>Certains sont déposés par un <strong>publicitaire</strong> présent sur des milliers de sites. Il reconnaît son badge partout où tu passes : c’est pour ça que les chaussures regardées une fois te suivent ensuite de site en site.</p>
  <p class="note">Les règles : refuser doit être aussi simple qu’accepter (un bouton « Tout refuser » dès le premier écran), aucune case cochée d’avance, et tu peux changer d’avis à tout moment, souvent via un lien « Cookies » en bas de page.</p>
{/snippet}

{#snippet rights_()}
  <p>Le RGPD te donne aussi des <strong>droits</strong>, que tu peux exercer gratuitement, auprès de n’importe quelle entreprise ou administration :</p>
  <ul class="cases">
    {#each rights as r}<li><strong>{r.name}</strong> : {r.text}</li>{/each}
  </ul>
  <p>Elle a <strong>un mois</strong> pour te répondre. Elle peut prolonger ce délai de deux mois si la demande est compliquée, mais elle doit te prévenir.</p>
{/snippet}

{#snippet howTo()}
  <p>Pas besoin d’avocat : un simple e-mail suffit. Cherche dans la « politique de confidentialité » du site l’adresse prévue pour ces demandes (souvent appelée DPO, le délégué à la protection des données). Par exemple :</p>
  <blockquote class="letter">
    <p>Bonjour,</p>
    <p>En application de l’article 15 du RGPD, je vous demande de me dire si vous traitez des données personnelles me concernant et, si oui, de m’en transmettre une copie.</p>
    <p>Prénom Nom, adresse e-mail utilisée pour mon compte</p>
  </blockquote>
  <p>Pas de réponse au bout d’un mois, ou une réponse qui ne te convient pas ? Tu peux porter plainte, gratuitement, auprès de l’<strong>Autorité de protection des données</strong> (APD), le gendarme belge du RGPD.</p>
{/snippet}

{#snippet remember()}
  <div class="rule">
    <ul>
      <li>Quand tu crées un compte, tes données vont dans la <strong>base de données</strong> de l’entreprise, sur son serveur.</li>
      <li>Une base peut <strong>fuir</strong> : donne le moins d’informations possible, et jamais le même mot de passe partout.</li>
      <li>Le <strong>RGPD</strong> t’autorise à savoir ce qu’on garde sur toi, à le faire corriger ou effacer, et à refuser la publicité.</li>
    </ul>
  </div>
  <p>Un réflexe simple : devant un formulaire, demande-toi si chaque case est vraiment nécessaire. Une donnée que tu ne donnes pas ne peut pas fuir.</p>
{/snippet}

<Steps
  title="Tes données dans les bases de données"
  steps={[
    { title: 'Tu crées un compte : où vont tes données ?', body: account },
    { title: 'Une base de données, c’est un grand tableur', body: table },
    { title: 'Ce que la base sait de toi', body: everywhere },
    { title: 'Les fuites de données', body: leak },
    { title: 'Que font les pirates d’une base volée ?', body: after },
    { title: 'Le RGPD : des règles pour les entreprises', body: rgpd },
    { title: 'La bannière des cookies', body: cookies },
    { title: 'Le RGPD : tes droits', body: rights_ },
    { title: 'Exercer tes droits', body: howTo },
    { title: 'À retenir', body: remember },
  ]}
  {onstart}
  {onback}
/>

<style>
  .cases {
    margin: 0;
    padding-left: 1.25rem;
    display: grid;
    gap: 0.4rem;
  }
  .letter {
    margin: 0;
    padding: 0.75rem 1rem;
    border-left: 4px solid var(--accent);
    background: var(--accent-soft);
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  }
  .letter p { margin: 0 0 0.5rem; }
  .letter p:last-child { margin: 0; font-style: italic; }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.4rem; }
  .note { color: var(--muted); margin: 0; }
</style>
