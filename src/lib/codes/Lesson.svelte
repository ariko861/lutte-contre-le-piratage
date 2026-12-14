<script>
  // Leçon : petite histoire des codes secrets, de César au cadenas HTTPS.
  // Chaque grande étape est montrée par un schéma qu'on manipule.
  import Steps from '../Steps.svelte'
  import Caesar from './Caesar.svelte'
  import Frequency from './Frequency.svelte'
  import Rotor from './Rotor.svelte'
  import Padlock from './Padlock.svelte'

  let { onstart, onback } = $props()
</script>

{#snippet intro()}
  <p>Chaque fois que tu vois le cadenas 🔒 dans la barre d’adresse, ou que WhatsApp t’annonce que tes messages sont « chiffrés de bout en bout », tu utilises un <strong>code secret</strong>. Ils sont l’aboutissement de plus de 2 000 ans d’une course entre ceux qui cachent et ceux qui cherchent.</p>
  <p>Deux mots pour commencer :</p>
  <ul class="list">
    <li><strong>Chiffrer</strong> : transformer un message pour le rendre illisible. On dit aussi crypter.</li>
    <li><strong>La clé</strong> : le petit secret qui permet de chiffrer et de déchiffrer. Sans elle, le message reste du charabia.</li>
  </ul>
{/snippet}

{#snippet caesar()}
  <p>Selon l’historien romain Suétone, Jules César chiffrait ses lettres en remplaçant chaque lettre par celle qui se trouve <strong>trois rangs plus loin</strong> dans l’alphabet : A devient D, B devient E… La clé, c’est ce décalage.</p>
  <p>Tu as intercepté un message. Tourne la roue jusqu’à ce qu’il devienne lisible :</p>
  <Caesar />
{/snippet}

{#snippet frequency()}
  <p>Le code de César a un gros défaut : il n’y a que 25 décalages possibles. On peut tous les essayer. Mais même un code plus compliqué, où chaque lettre est remplacée par n’importe quelle autre, tombe facilement.</p>
  <p>Au IXᵉ siècle, le savant arabe <strong>Al-Kindi</strong> décrit la méthode : <strong>compter les lettres</strong>. Dans un texte français, le E est de loin la lettre la plus fréquente. Dans le message chiffré, la lettre la plus fréquente cache donc probablement le E.</p>
  <Frequency />
{/snippet}

{#snippet enigma()}
  <p>Pour résister à ce comptage, il faut qu’une même lettre ne soit pas toujours chiffrée de la même façon. C’est l’idée de la machine <strong>Enigma</strong>, utilisée par l’armée allemande pendant la Seconde Guerre mondiale.</p>
  <p>À l’intérieur, des disques (les <strong>rotors</strong>) changent le chiffrement, et l’un d’eux avance d’un cran à chaque touche frappée. Voici le principe, en très simplifié :</p>
  <Rotor />
  <p>Avec ses rotors et ses câbles, Enigma offrait environ <strong>159 milliards de milliards</strong> de réglages. L’armée allemande la croyait incassable.</p>
{/snippet}

{#snippet broken()}
  <p>Elle a pourtant été cassée, en deux temps :</p>
  <ul class="list">
    <li><strong>En Pologne</strong>, dès 1932, trois jeunes mathématiciens, <strong>Marian Rejewski</strong>, <strong>Jerzy Różycki</strong> et <strong>Henryk Zygalski</strong>, réussissent à reconstituer la machine par le calcul. En 1939, juste avant l’invasion de leur pays, ils transmettent tout aux Français et aux Britanniques.</li>
    <li><strong>En Angleterre</strong>, à Bletchley Park, <strong>Alan Turing</strong> et Gordon Welchman conçoivent des machines électromécaniques, les « bombes », qui testent des milliers de réglages. Près de 10 000 personnes y travaillent en 1945, en majorité des femmes.</li>
  </ul>
  <p>La faille ne venait pas tant de la machine que des <strong>humains</strong> : des messages qui commençaient toujours de la même façon, comme le bulletin météo du matin, donnaient un point de départ.</p>
  <p class="note">Certains historiens estiment que ce travail a raccourci la guerre de deux ans ou plus. L’estimation est discutée, mais son importance ne l’est pas.</p>
{/snippet}

{#snippet keyProblem()}
  <p>Tous ces codes ont un même point faible : <strong>l’envoyeur et le destinataire doivent partager la clé</strong>. Les Allemands distribuaient des carnets de réglages à leurs opérateurs ; s’emparer d’un carnet, c’était lire tous les messages.</p>
  <p>Sur internet, le problème devient énorme. Tu veux parler en secret avec le site de ta banque, que tu n’as jamais rencontré, à travers des réseaux que n’importe qui peut écouter (un wifi public, par exemple). Comment vous mettre d’accord sur une clé, sans que l’espion l’entende ?</p>
  <p>Pendant des siècles, on a pensé que c’était impossible.</p>
{/snippet}

{#snippet publicKey()}
  <p>En 1976, les Américains <strong>Whitfield Diffie</strong> et <strong>Martin Hellman</strong> publient la solution : la <strong>cryptographie à clé publique</strong>. Un an plus tard, Rivest, Shamir et Adleman en tirent la méthode RSA, encore utilisée aujourd’hui.</p>
  <p>L’idée ressemble à un cadenas : tout le monde peut le fermer, mais seul celui qui a la clé peut l’ouvrir. Suis le trajet :</p>
  <Padlock />
  <p class="note">On a appris en 1997 que des chercheurs du renseignement britannique avaient trouvé la même idée quelques années plus tôt, mais elle était restée secrète.</p>
{/snippet}

{#snippet https()}
  <p>C’est exactement ce que fait ton navigateur quand tu vois le cadenas 🔒 : HTTPS utilise une clé publique pour se mettre d’accord sur un code secret avec le site, puis chiffre toute la conversation avec lui.</p>
  <p>Il reste un piège : et si l’espion envoyait <strong>son propre</strong> cadenas en se faisant passer pour la banque ? C’est pourquoi le site présente aussi un <strong>certificat</strong>, une sorte de carte d’identité signée par une autorité reconnue, que ton navigateur vérifie tout seul.</p>
  <p class="note">Attention : le cadenas garantit que personne n’écoute la conversation, pas que le site soit honnête. Un faux site de banque peut très bien avoir son cadenas.</p>
{/snippet}

{#snippet today()}
  <p>Les messageries comme Signal ou WhatsApp vont plus loin : le <strong>chiffrement de bout en bout</strong>. Les clés restent sur les téléphones, et même l’entreprise qui transporte les messages ne peut pas les lire.</p>
  <p>Cela relance un débat aussi vieux que le chiffrement lui-même :</p>
  <ul class="list">
    <li>La police et certains gouvernements, y compris en Europe, demandent un moyen de lire les messages des criminels, par exemple pour lutter contre les abus sur enfants.</li>
    <li>Les spécialistes de la sécurité répondent qu’une « porte dérobée » réservée aux gentils n’existe pas : une faille voulue finit toujours par être trouvée par d’autres.</li>
  </ul>
  <p>Et une nouvelle course a commencé : de futurs <strong>ordinateurs quantiques</strong> pourraient casser les clés publiques actuelles. De nouvelles méthodes, conçues pour leur résister, commencent déjà à être déployées.</p>
{/snippet}

{#snippet remember()}
  <div class="rule">
    <ul>
      <li>Un code n’est solide que si sa <strong>clé</strong> reste secrète, et si personne ne trouve de régularité dans les messages.</li>
      <li>La <strong>clé publique</strong> a réglé le vieux problème : se mettre d’accord sur un secret à travers un réseau que tout le monde écoute.</li>
      <li>Le cadenas 🔒 protège la conversation, <strong>pas</strong> l’honnêteté du site : vérifie toujours l’adresse.</li>
    </ul>
  </div>
  <p>Et souvent, comme pour Enigma, la faille n’est pas dans les mathématiques, mais chez les humains : un mot de passe réutilisé, un code donné au téléphone à un faux conseiller.</p>
{/snippet}

<Steps
  title="Codes secrets, de César à HTTPS"
  steps={[
    { title: 'Chiffrer, une très vieille idée', body: intro },
    { title: 'Le code de César', body: caesar },
    { title: 'Casser un code en comptant', body: frequency },
    { title: 'Enigma : un code qui change à chaque lettre', body: enigma },
    { title: 'Comment Enigma a été cassée', body: broken },
    { title: 'Le problème de la clé', body: keyProblem },
    { title: 'La clé publique : un cadenas ouvert', body: publicKey },
    { title: 'Le cadenas de ton navigateur', body: https },
    { title: 'Aujourd’hui : chiffrement et débats', body: today },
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
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.4rem; }
  .note { color: var(--muted); margin: 0; }
</style>
