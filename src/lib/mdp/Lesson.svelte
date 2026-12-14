<script>
  // Leçon : comment les pirates trouvent un mot de passe, la longueur, la phrase de passe,
  // un mot de passe par site, le gestionnaire, l'empreinte (hachage),
  // la double vérification et les clés d'accès.
  import Steps from '../Steps.svelte'
  import Strength from './Strength.svelte'
  import Hash from './Hash.svelte'

  let { onstart, onback } = $props()

  const common = ['123456', '123456789', 'azerty', 'motdepasse', 'password', 'soleil', 'loulou', 'bonjour']
</script>

{#snippet how()}
  <p>Pour entrer dans ton compte, un pirate a besoin de ton mot de passe. Il a trois grands moyens de l’obtenir :</p>
  <ul class="list">
    <li><strong>Le deviner</strong> : un programme essaie des millions de mots de passe, en commençant par les plus probables.</li>
    <li><strong>Le récupérer dans une fuite</strong> : un site où tu as un compte se fait voler sa base de données (voir le module précédent).</li>
    <li><strong>Te le demander</strong> : un faux e-mail, un faux SMS, un faux site de ta banque. C’est l’hameçonnage, vu dans le module sur les e-mails.</li>
  </ul>
  <p>Contre chacun, il y a une parade. C’est l’objet de cette leçon.</p>
{/snippet}

{#snippet guess()}
  <p>Les pirates ne devinent pas au hasard. Ils ont des listes de <strong>centaines de millions</strong> de vrais mots de passe, récupérés dans des fuites, et ils commencent par les plus courants. Parmi eux :</p>
  <ul class="common">
    {#each common as p}<li><code>{p}</code></li>{/each}
  </ul>
  <p>Ils essaient aussi les variantes que tout le monde croit malines : un prénom avec une année (<code>Emma2015</code>), des lettres remplacées par des chiffres (<code>s0l3il</code>), un point d’exclamation à la fin. Les programmes les connaissent toutes.</p>
{/snippet}

{#snippet length()}
  <p>Si ton mot de passe est vraiment tiré au hasard, combien de temps faudrait-il pour tous les essayer ? Joue avec la longueur et les sortes de caractères :</p>
  <Strength />
  <p>Chaque caractère en plus multiplie le travail du pirate. <strong>La longueur compte plus que tout</strong> : ajouter des caractères est plus efficace que d’ajouter des symboles.</p>
  <p class="note">Le calcul suppose 10 milliards d’essais par seconde : c’est l’ordre de grandeur d’un pirate bien équipé, quand le site a mal rangé ses mots de passe. Et il ne vaut que pour un mot de passe tiré au hasard : <code>motdepasse</code> a beau faire 10 caractères, il tombe en une fraction de seconde.</p>
{/snippet}

{#snippet phrase()}
  <p>Un long mot de passe au hasard, c’est impossible à retenir. La solution : la <strong>phrase de passe</strong>. Cinq mots (ou plus), choisis au hasard, mis bout à bout :</p>
  <p class="example"><code>gaufre-phare-trottinette-citron-nuage</code></p>
  <p>Facile à retenir (imagine une gaufre qui fait de la trottinette autour d’un phare, sous un nuage en forme de citron), et des milliers de fois plus long à trouver qu’un mot de passe compliqué de 8 caractères. Compare dans le schéma précédent, avec « Des mots ». Le site belge <strong>Safeonweb</strong> conseille aussi les phrases de passe.</p>
  <p class="note">Le hasard est essentiel. Une citation célèbre, des paroles de chanson ou « jetaimemamoune » sont dans les listes des pirates.</p>
{/snippet}

{#snippet unique()}
  <p>Le piège le plus courant : utiliser le <strong>même mot de passe partout</strong>. Le jour où un seul de ces sites fuit, les pirates essaient ton e-mail et ce mot de passe sur ta messagerie, tes réseaux sociaux, tes boutiques en ligne… et toutes ces portes s’ouvrent.</p>
  <p>Avec un mot de passe différent par site, une fuite n’ouvre qu’une porte : celle du site qui a fui.</p>
  <p class="note">Le plus précieux de tous, c’est celui de ta <strong>messagerie e-mail</strong> : avec « Mot de passe oublié ? », celui qui contrôle ton e-mail peut changer le mot de passe de presque tous tes autres comptes.</p>
{/snippet}

{#snippet manager()}
  <p>Un mot de passe différent et long pour chacun de tes 50 comptes ? Personne ne retient ça. C’est le travail du <strong>gestionnaire de mots de passe</strong> : un coffre-fort numérique qui les retient pour toi, et peut en inventer de très solides.</p>
  <ul class="list">
    <li>Tu ne retiens plus qu’<strong>un seul</strong> mot de passe : celui du coffre. Choisis une bonne phrase de passe.</li>
    <li>Il remplit les formulaires de connexion à ta place… et refuse de le faire sur un faux site dont l’adresse ne correspond pas. Une protection de plus contre l’hameçonnage.</li>
  </ul>
  <p>Il est souvent déjà là : dans ton navigateur ou ton téléphone (Google, Apple). Il existe aussi des applis dédiées, comme Bitwarden, qui est open source.</p>
  <p class="note">Tous les œufs dans le même panier ? Oui, c’est pourquoi le coffre mérite une phrase de passe solide et la double vérification. Mais c’est bien moins risqué que le même mot de passe partout.</p>
{/snippet}

{#snippet hash()}
  <p>Un site sérieux ne garde pas ton mot de passe dans sa base de données. Il garde son <strong>empreinte</strong> : un code calculé à partir du mot de passe, impossible à « remonter ». Comme une empreinte digitale : elle permet de te reconnaître, mais pas de reconstituer ta main. Essaie :</p>
  <Hash />
  <p>Change une seule lettre (<code>Soleil</code>) : l’empreinte n’a plus rien à voir. Quand tu te connectes, le site calcule l’empreinte de ce que tu tapes et la compare à celle qu’il a gardée.</p>
  <p class="note">Un pirate qui vole ces empreintes ne peut pas les remonter. Mais il peut calculer celles de millions de mots de passe probables, et chercher les mêmes : c’est ainsi qu’il « devine ». Les sites sérieux font donc ce calcul de façon lente exprès, pour le freiner. Les mots de passe volés à LinkedIn en 2012 n’avaient pas cette protection : la plupart ont été retrouvés.</p>
{/snippet}

{#snippet twoFactor()}
  <p>Et si ton mot de passe est volé malgré tout ? La <strong>double vérification</strong> (ou « authentification à deux facteurs ») demande une deuxième preuve :</p>
  <ul class="list">
    <li>quelque chose que tu <strong>sais</strong> : ton mot de passe ;</li>
    <li>et quelque chose que tu <strong>as</strong> : ton téléphone, qui reçoit un code ou affiche une demande de confirmation (itsme, l’appli de ta banque, une appli de codes).</li>
  </ul>
  <p>Un pirate qui n’a que ton mot de passe reste à la porte. Active-la partout où c’est possible, et d’abord pour ton e-mail.</p>
  <p class="note">Le code par SMS protège moins bien qu’une appli, mais beaucoup mieux que rien. Et une règle d’or : ne donne jamais ce code à personne, et ne valide jamais une demande que tu n’as pas lancée toi-même. Ta banque ne te le demandera jamais.</p>
{/snippet}

{#snippet passkeys()}
  <p>De plus en plus de sites proposent de se passer de mot de passe grâce aux <strong>clés d’accès</strong> (« passkeys » en anglais). Ton téléphone ou ton ordinateur garde une clé secrète, et tu la débloques avec ton doigt, ton visage ou ton code de déverrouillage.</p>
  <ul class="list">
    <li>Rien à retenir, rien à taper.</li>
    <li>Impossible à donner à un faux site : la clé ne fonctionne qu’avec le vrai.</li>
    <li>Rien d’utile à voler dans la base du site : il ne garde que la partie publique de la clé.</li>
  </ul>
  <p class="note">Tous les sites ne les proposent pas encore. Quand on te les propose, c’est une bonne idée de les essayer.</p>
{/snippet}

{#snippet remember()}
  <div class="rule">
    <ul>
      <li>Une <strong>phrase de passe</strong> de cinq mots au hasard vaut mieux qu’un mot de passe court et compliqué.</li>
      <li><strong>Un mot de passe par site</strong>, retenu par un <strong>gestionnaire</strong>.</li>
      <li>La <strong>double vérification</strong> partout où c’est possible, en commençant par ton e-mail. Et ne donne jamais un code reçu.</li>
    </ul>
  </div>
  <p>Pour commencer, pas besoin de tout changer d’un coup : protège d’abord ton e-mail, puis ta banque, puis le reste au fil des connexions.</p>
{/snippet}

<Steps
  title="Mots de passe et double vérification"
  steps={[
    { title: 'Comment un pirate trouve un mot de passe', body: how },
    { title: 'Les mots de passe que tout le monde choisit', body: guess },
    { title: 'La longueur compte plus que tout', body: length },
    { title: 'La phrase de passe', body: phrase },
    { title: 'Un mot de passe par site', body: unique },
    { title: 'Le gestionnaire de mots de passe', body: manager },
    { title: 'Ce que le site garde : une empreinte', body: hash },
    { title: 'La double vérification', body: twoFactor },
    { title: 'Les clés d’accès, sans mot de passe', body: passkeys },
    { title: 'À retenir', body: remember },
  ]}
  {onstart}
  {onback}
/>

<style>
  .list {
    margin: 0;
    padding-left: 1.25rem;
    display: grid;
    gap: 0.4rem;
  }
  .common {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .common li {
    padding: 0.2rem 0.6rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
  }
  .example { margin: 0; font-size: 1.1rem; }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.4rem; }
  .note { color: var(--muted); margin: 0; }
</style>
