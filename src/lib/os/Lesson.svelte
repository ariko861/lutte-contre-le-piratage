<script>
  // Leçon : ce qu'est un système d'exploitation, les grandes familles
  // (Windows, macOS, Linux, Android, iOS), pourquoi une appli est faite pour un système,
  // qui décide de ce qu'on peut installer, les autorisations, et la durée du suivi.
  import Steps from '../Steps.svelte'
  import Layers from './Layers.svelte'

  let { onstart, onback } = $props()

  const computers = [
    { name: 'Windows', who: 'Microsoft', text: 'Le plus répandu : environ 7 ordinateurs sur 10 dans le monde. Fermé, vendu avec la plupart des PC.' },
    { name: 'macOS', who: 'Apple', text: 'Uniquement sur les Mac. Fermé : Apple fabrique à la fois l’ordinateur et le système.' },
    { name: 'Linux', who: 'Des milliers de contributeurs', text: 'Libre et gratuit. On l’installe soi-même, sous forme de « distributions » : Ubuntu, Linux Mint, Fedora…' },
  ]

  const phones = [
    { name: 'Android', who: 'Google', text: 'Environ 7 téléphones sur 10 dans le monde (Samsung, Xiaomi, Pixel…). Construit sur Linux, avec des services Google par-dessus.' },
    { name: 'iOS', who: 'Apple', text: 'Uniquement sur les iPhone (et iPadOS sur les iPad). Fermé, comme macOS.' },
  ]

  const support = [
    { what: 'Windows 10', text: 'plus de corrections depuis octobre 2025, sauf pour les ordinateurs inscrits aux mises à jour prolongées (gratuites en Europe), qui en reçoivent jusqu’en octobre 2027. Après, c’est fini.' },
    { what: 'Téléphones Android', text: 'de 2 à 7 ans selon la marque et le modèle. Depuis juin 2025, une règle européenne impose aux nouveaux modèles vendus dans l’Union des mises à jour pendant au moins 5 ans après la fin de leur vente.' },
    { what: 'iPhone', text: 'en général 5 à 7 ans, sans date de fin annoncée à l’avance.' },
  ]
</script>

{#snippet what()}
  <p>Quand tu allumes ton ordinateur ou ton téléphone, un premier programme démarre avant tous les autres : le <strong>système d’exploitation</strong> (en anglais <em>operating system</em>, d’où le sigle <strong>OS</strong>).</p>
  <p>C’est le régisseur du théâtre. Il ne joue pas la pièce, mais rien ne marche sans lui : il allume l’écran, lit le clavier, range les fichiers, partage la mémoire entre les applis, et décide qui a le droit de faire quoi.</p>
  <p class="note">Windows, macOS, Linux, Android et iOS sont des systèmes d’exploitation. Word, WhatsApp ou Firefox, eux, sont des applis : ils tournent <em>par-dessus</em>.</p>
{/snippet}

{#snippet layers()}
  <p>Une appli ne touche jamais directement la caméra, le disque ou le Wi-Fi. Elle <strong>demande au système</strong>, qui vérifie et fait le travail. Choisis une action :</p>
  <Layers />
  <p class="note">C’est ce passage obligé qui permet au système de te protéger : il peut refuser une demande, ou te la poser.</p>
{/snippet}

{#snippet families()}
  <p>Il existe une poignée de grands systèmes. Sur les <strong>ordinateurs</strong> :</p>
  <ul class="cards">
    {#each computers as s}<li><strong>{s.name}</strong> <span class="who">({s.who})</span><br>{s.text}</li>{/each}
  </ul>
  <p>Un système <strong>fermé</strong> garde sa recette secrète : son code, les instructions écrites par ses programmeurs, seul le fabricant peut le lire et le modifier. Un système <strong>libre</strong> publie sa recette : tout le monde peut l’étudier, l’adapter et la partager.</p>
  <p>Sur les <strong>téléphones et tablettes</strong> :</p>
  <ul class="cards">
    {#each phones as s}<li><strong>{s.name}</strong> <span class="who">({s.who})</span><br>{s.text}</li>{/each}
  </ul>
  <p class="note">Ils ont un air de famille : macOS, iOS, Linux et Android descendent tous, de près ou de loin, d’Unix, un système né en 1969. Windows a une histoire à part.</p>
{/snippet}

{#snippet linux()}
  <p>Peu de gens ont Linux sur leur ordinateur. Pourtant, tu t’en sers tous les jours sans le savoir :</p>
  <ul class="list">
    <li>il fait tourner la grande majorité des <strong>serveurs</strong> qui affichent les sites web ;</li>
    <li>il est caché dans ta <strong>box internet</strong>, beaucoup de <strong>télévisions</strong> et de voitures ;</li>
    <li><strong>Android</strong> est construit dessus ;</li>
    <li>la quasi-totalité des 500 <strong>superordinateurs</strong> les plus puissants du monde tournent sous Linux.</li>
  </ul>
  <p>Linux a été lancé en 1991 par un étudiant finlandais, Linus Torvalds, et il est open source : n’importe qui peut le reprendre et l’adapter. C’est ce qui l’a rendu si présent.</p>
{/snippet}

{#snippet language()}
  <p>Chaque système a sa propre façon de recevoir les demandes des applis. Une appli est donc fabriquée <strong>pour un système précis</strong>. Un programme <code>.exe</code> est fait pour Windows : sur un Mac ou un téléphone, il ne s’ouvre même pas.</p>
  <p>C’est pour ça qu’une appli existe parfois en plusieurs versions, ou pas du tout sur ton système.</p>
  <p>Les <strong>sites web</strong>, eux, marchent partout : ils sont écrits dans les langages du web, et chaque système a son navigateur pour les lire.</p>
  <p class="note">Même chose pour les logiciels malveillants : un virus fait pour Windows ne fait rien sur un iPhone. Mais une arnaque par e-mail, elle, marche sur tous les systèmes, parce qu’elle vise la personne, pas la machine.</p>
{/snippet}

{#snippet control()}
  <p>Tous les systèmes ne te laissent pas la même liberté :</p>
  <ul class="list">
    <li><strong>Windows et macOS</strong> : tu peux installer un programme venu de n’importe où. macOS avertit quand il ne vient pas d’un développeur vérifié par Apple.</li>
    <li><strong>Linux</strong> : tu installes surtout depuis la « logithèque » de ta distribution, une boutique gratuite de logiciels vérifiés. Mais tu restes maître de ta machine.</li>
    <li><strong>Android</strong> : le Play Store de Google, mais tu peux aussi installer une appli d’ailleurs, après avoir accepté un avertissement.</li>
    <li><strong>iPhone</strong> : longtemps uniquement l’App Store d’Apple. Depuis 2024, une loi européenne oblige Apple à accepter d’autres boutiques dans l’Union.</li>
  </ul>
  <p class="note">Une boutique unique, est-ce une protection ou un contrôle ? Les deux, et ça se discute. Apple met en avant la sécurité ; ses critiques soulignent qu’elle décide seule de ce qui existe sur ton téléphone, et prélève une commission sur les ventes.</p>
{/snippet}

{#snippet permissions()}
  <p>Sur un téléphone, chaque appli vit dans sa <strong>bulle</strong> : elle ne peut pas lire les fichiers des autres applis. Pour accéder à ta position, ton micro, tes photos ou tes contacts, elle doit demander, et le système te pose la question.</p>
  <p>Avant de dire oui, demande-toi : <strong>en a-t-elle besoin pour ce que j’attends d’elle ?</strong></p>
  <ul class="list">
    <li>Une appli de navigation qui veut ta position : logique.</li>
    <li>Une lampe de poche qui veut tes contacts et ta position : non. Ces données ont de la valeur, et certaines applis gratuites vivent de leur revente.</li>
  </ul>
  <p class="note">Tu peux revoir à tout moment ce que tu as accordé, dans les réglages du téléphone, rubrique « Confidentialité » ou « Autorisations ».</p>
{/snippet}

{#snippet lifespan()}
  <p>Un système reçoit des mises à jour pendant un temps limité. Après, il continue de marcher, mais ses nouvelles failles ne sont plus jamais corrigées.</p>
  <ul class="list">
    {#each support as s}<li><strong>{s.what}</strong> : {s.text}</li>{/each}
  </ul>
  <p class="note">Un ordinateur trop ancien pour Windows 11 n’est pas bon à jeter : on peut souvent y installer une distribution Linux, gratuite et tenue à jour, qui lui donne quelques années de plus.</p>
{/snippet}

{#snippet remember()}
  <div class="rule">
    <ul>
      <li>Le <strong>système d’exploitation</strong> fait tourner l’appareil. Les applis lui demandent tout : il vérifie, et peut refuser.</li>
      <li>Ordinateurs : <strong>Windows</strong>, <strong>macOS</strong>, <strong>Linux</strong>. Téléphones : <strong>Android</strong> et <strong>iOS</strong>. Linux est aussi partout où on ne le voit pas.</li>
      <li>Une appli est faite pour un système ; un site web marche partout. Une arnaque aussi.</li>
      <li>N’accorde à une appli que les <strong>autorisations</strong> dont elle a besoin, et garde un système qui reçoit encore des <strong>mises à jour</strong>.</li>
    </ul>
  </div>
{/snippet}

<Steps
  title="Windows, macOS, Linux, Android…"
  steps={[
    { title: 'Le programme qui fait tourner tous les autres', body: what },
    { title: 'Les applis passent par lui', body: layers },
    { title: 'Les grandes familles', body: families },
    { title: 'Linux, partout sans qu’on le voie', body: linux },
    { title: 'Pourquoi une appli ne marche pas partout', body: language },
    { title: 'Qui décide de ce que tu installes ?', body: control },
    { title: 'Les autorisations', body: permissions },
    { title: 'Combien de temps ton système est-il suivi ?', body: lifespan },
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
    gap: 0.5rem;
  }
  .cards {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.5rem;
  }
  .cards li {
    padding: 0.5rem 0.8rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
  }
  .who { color: var(--muted); }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.5rem; }
  .note { color: var(--muted); margin: 0; }
</style>
