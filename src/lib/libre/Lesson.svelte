<script>
  // Leçon : l'open source, briques du numérique ; ce qu'est une faille ;
  // à quoi servent les mises à jour, avec l'exemple des failles PHP de l'automne 2026.
  // Sources PHP : annonces et ChangeLog de php.net (21 octobre et 19 novembre 2026).
  import Steps from '../Steps.svelte'
  import Stack from './Stack.svelte'

  let { onstart, onback } = $props()

  const examples = [
    { name: 'Firefox', text: 'le navigateur' },
    { name: 'VLC', text: 'le lecteur de vidéos au cône orange' },
    { name: 'LibreOffice', text: 'traitement de texte et tableur' },
    { name: 'Linux', text: 'un système d’exploitation, comme Windows' },
    { name: 'WordPress', text: 'de quoi fabriquer un site web' },
    { name: 'PHP, Python', text: 'des langages de programmation' },
  ]

  const life = [
    { title: 'Découverte', text: 'Quelqu’un trouve l’erreur : un chercheur en sécurité, un développeur… ou un pirate.' },
    { title: 'Signalement discret', text: 'Un chercheur honnête prévient les développeurs en privé, sans rien publier.' },
    { title: 'Correction', text: 'Les développeurs corrigent le code et préparent une nouvelle version.' },
    { title: 'Mise à jour et annonce', text: 'La version corrigée est publiée, et la faille est annoncée pour que tout le monde se mette à jour.' },
    { title: 'La course', text: 'Une fois la faille connue, des pirates s’en prennent à tous ceux qui n’ont pas encore mis à jour.' },
  ]
</script>

{#snippet source()}
  <p>Dans le module précédent, on a vu qu’un programme est écrit par des humains, ligne par ligne. Ce texte s’appelle le <strong>code source</strong> : c’est la recette du logiciel.</p>
  <ul class="pair">
    <li><strong>Logiciel fermé</strong> (ou « propriétaire ») : la recette reste secrète. Tu reçois le plat, pas la recette. C’est le cas de Windows, de Word ou de WhatsApp.</li>
    <li><strong>Logiciel open source</strong> (« au code ouvert ») : la recette est publiée. Tout le monde peut la lire, l’étudier, la modifier et la partager, en respectant sa <strong>licence</strong>, le petit contrat qui fixe les règles.</li>
  </ul>
  <p class="note">On parle aussi de <strong>logiciel libre</strong>. Les deux mots désignent presque toujours les mêmes logiciels, mais « libre » insiste sur les libertés de l’utilisateur, « open source » sur la façon de les fabriquer à plusieurs.</p>
{/snippet}

{#snippet who()}
  <p>Tu en utilises sans doute déjà :</p>
  <ul class="examples">
    {#each examples as e}<li><strong>{e.name}</strong> : {e.text}</li>{/each}
  </ul>
  <p>Ils sont fabriqués par des bénévoles, des fondations, et beaucoup d’entreprises qui paient des développeurs pour y travailler : elles ont tout intérêt à partager des briques communes plutôt que de tout refaire chacune de leur côté.</p>
  <p class="note">Open source ne veut pas dire amateur : ces logiciels font tourner des banques, des hôpitaux et des administrations. Et ce site-ci est lui aussi sous licence libre (MIT).</p>
{/snippet}

{#snippet bricks()}
  <p>Personne ne construit une appli ou un site à partir de rien. On assemble des <strong>briques</strong> déjà écrites, et une grande partie d’entre elles sont open source. Ouvre les couches d’un simple site d’actualités :</p>
  <Stack />
  <p>Même un logiciel fermé contient presque toujours des briques open source. Elles sont partout, souvent invisibles : dans ta box, ta télé, ta voiture.</p>
{/snippet}

{#snippet fragile()}
  <p>Certaines de ces briques, utilisées par des millions de systèmes, ne sont entretenues que par une poignée de personnes, parfois bénévoles. Quand une erreur s’y glisse, c’est tout l’édifice qui est touché :</p>
  <ul class="cases">
    <li><strong>2014, Heartbleed</strong> : une erreur dans OpenSSL permettait de lire des morceaux de mémoire de serveurs sécurisés, mots de passe compris. Des centaines de milliers de sites sécurisés étaient touchés.</li>
    <li><strong>2021, Log4Shell</strong> : une petite brique utilisée pour écrire des journaux dans des logiciels du monde entier laissait des pirates prendre le contrôle de serveurs à distance.</li>
    <li><strong>2024, xz</strong> : un pirate a gagné la confiance de l’unique responsable d’un petit outil pendant deux ans, puis y a caché une porte dérobée. Un développeur l’a repérée par hasard, juste avant qu’elle ne se répande.</li>
  </ul>
  <p class="note">L’open source est-il plus sûr ? Ça se discute. Tout le monde peut lire le code, donc tout le monde peut y chercher des failles : pour les corriger, ou pour les exploiter. Et les logiciels fermés ont aussi leurs failles, simplement moins visibles.</p>
{/snippet}

{#snippet flaw()}
  <p>Une <strong>faille</strong>, c’est une erreur dans un programme qui permet de faire quelque chose qui ne devrait pas être possible. Souviens-toi du OU écrit à la place d’un ET : le programme marche, personne ne remarque rien, mais la porte est ouverte.</p>
  <p>Selon la faille, un pirate peut :</p>
  <ul class="examples">
    <li><strong>lire</strong> ce qu’il ne devrait pas voir (des mots de passe, des données de clients) ;</li>
    <li><strong>faire planter</strong> un service pour le rendre inaccessible ;</li>
    <li>le pire : <strong>exécuter son propre code</strong> sur la machine, c’est-à-dire en prendre les commandes.</li>
  </ul>
  <p class="note">Chaque faille connue reçoit un numéro de dossier, comme <code>CVE-2026-115560</code>, et une note de gravité sur 10. À partir de 9, on parle de faille <strong>critique</strong>.</p>
{/snippet}

{#snippet lifecycle()}
  <p>Une faille passe en général par ces étapes :</p>
  <ol class="life">
    {#each life as s}<li><strong>{s.title}</strong> : {s.text}</li>{/each}
  </ol>
  <p>Le danger est le plus grand <strong>juste après l’annonce</strong> : les pirates savent où frapper, et beaucoup de machines n’ont pas encore la correction. D’où l’importance de mettre à jour vite.</p>
  <p class="note">Quand des pirates exploitent une faille avant que les développeurs la connaissent, on parle de faille « zero-day » (« jour zéro ») : les développeurs ont eu zéro jour pour la corriger.</p>
{/snippet}

{#snippet php()}
  <p><strong>PHP</strong> est un langage open source, utilisé par une grande partie des sites web, dont tous ceux faits avec WordPress. Une faille dans PHP, c’est une faille dans une brique posée sous des millions de sites.</p>
  <ul class="cases">
    <li><strong>21 octobre 2026</strong> : PHP publie des versions corrigeant deux failles critiques, qui pouvaient permettre à un pirate, sans compte ni mot de passe, d’exécuter son propre code sur un serveur.</li>
    <li><strong>19 novembre 2026</strong> : nouvelle série de corrections, pour 18 failles cette fois. Plusieurs pouvaient, elles aussi, mener à une prise de contrôle du serveur.</li>
  </ul>
  <p>Bonne nouvelle : selon l’équipe de PHP, les failles critiques de novembre ne touchaient que des serveurs réglés de façon peu courante. Mais pour savoir si on est concerné, il faut vérifier ses réglages un par un. Le plus simple et le plus sûr reste de <strong>mettre à jour</strong>.</p>
  <p class="note">Ce n’est pas à toi d’installer PHP : c’est l’hébergeur ou la personne qui gère le serveur d’un site qui le fait. Et l’ancienne version PHP 8.2 n’est plus corrigée après le 31 décembre 2026 : un site qui reste dessus ne recevra plus aucune correction.</p>
{/snippet}

{#snippet updates()}
  <p>Une mise à jour apporte parfois des nouveautés, mais surtout des <strong>corrections de failles</strong>. La remettre à plus tard, c’est laisser la porte ouverte pendant la course.</p>
  <div class="rule">
    <ul>
      <li>Active les <strong>mises à jour automatiques</strong> sur ton téléphone, ton ordinateur, ton navigateur et tes applis.</li>
      <li>Quand on te propose de <strong>redémarrer</strong> pour finir une mise à jour, fais-le : sinon la correction n’est pas appliquée.</li>
      <li>Méfie-toi des appareils qui ne reçoivent <strong>plus de mises à jour</strong> (vieux téléphone, vieux Windows) : ils marchent encore, mais les nouvelles failles n’y seront plus jamais corrigées. Évite d’y faire tes opérations bancaires.</li>
    </ul>
  </div>
  <p class="note">Une vraie mise à jour arrive par les réglages de ton appareil ou par la boutique d’applis. Une fenêtre sur un site qui crie « Ton navigateur est obsolète, télécharge la mise à jour ici ! » est un piège classique.</p>
{/snippet}

{#snippet remember()}
  <div class="rule">
    <ul>
      <li>Le <strong>code source</strong> est la recette d’un logiciel. En <strong>open source</strong>, elle est publique, et tout le monde peut la réutiliser.</li>
      <li>Le numérique est un empilement de <strong>briques</strong>, dont beaucoup sont open source et partagées par des millions de systèmes.</li>
      <li>Une <strong>faille</strong> est une erreur qui ouvre une porte. Quand elle touche une brique commune, elle touche tous ceux qui l’utilisent.</li>
      <li>Les <strong>mises à jour</strong> referment ces portes : installe-les vite, et seulement depuis les réglages ou la boutique officielle.</li>
    </ul>
  </div>
{/snippet}

<Steps
  title="Open source, failles et mises à jour"
  steps={[
    { title: 'Le code source : une recette publique ou secrète', body: source },
    { title: 'Qui fabrique l’open source ?', body: who },
    { title: 'Les briques du numérique', body: bricks },
    { title: 'Des briques parfois fragiles', body: fragile },
    { title: 'C’est quoi, une faille ?', body: flaw },
    { title: 'La vie d’une faille', body: lifecycle },
    { title: 'Un exemple : PHP, automne 2026', body: php },
    { title: 'Les mises à jour', body: updates },
    { title: 'À retenir', body: remember },
  ]}
  {onstart}
  {onback}
/>

<style>
  .pair, .examples, .cases, .life {
    margin: 0;
    padding-left: 1.25rem;
    display: grid;
    gap: 0.5rem;
  }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.5rem; }
  .note { color: var(--muted); margin: 0; }
</style>
