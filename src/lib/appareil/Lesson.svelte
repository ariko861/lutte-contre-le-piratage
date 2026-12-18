<script>
  // Leçon : pourquoi mettre à jour (introduction ; le détail est dans le module « libre »),
  // ce qu'est un logiciel malveillant, comment un antivirus le repère, ses limites,
  // ce qu'il faut selon le système, gratuit ou payant, et les faux antivirus.
  import Steps from '../Steps.svelte'
  import Scanner from './Scanner.svelte'

  let { onstart, onback } = $props()

  const malware = [
    { name: 'Le rançongiciel', text: 'chiffre tes fichiers, photos comprises, et réclame de l’argent pour te les rendre.' },
    { name: 'Le voleur de mots de passe', text: 'récupère discrètement ceux que ton navigateur a retenus.' },
    { name: 'Le logiciel espion', text: 'regarde ce que tu tapes, ce que tu lis, parfois ce que filme ta caméra.' },
    { name: 'Le cheval de Troie', text: 'se fait passer pour un programme utile (un jeu, une facture) pour que tu l’installes toi-même.' },
  ]

  const methods = [
    { icon: '🔎', name: 'L’empreinte', text: 'Chaque malware connu a une sorte d’empreinte digitale. L’antivirus compare chaque fichier à une liste d’empreintes, mise à jour plusieurs fois par jour. C’est un avis de recherche : efficace, mais seulement pour les malwares déjà repérés.' },
    { icon: '🌍', name: 'La réputation', text: 'Un programme installé sur des millions d’ordinateurs depuis des années est rassurant. Un fichier que personne n’a jamais vu, d’un éditeur inconnu, est surveillé de plus près.' },
    { icon: '👀', name: 'Le comportement', text: 'L’antivirus observe ce que font les programmes. Un programme qui modifie des centaines de fichiers en une minute, ou qui fouille dans les mots de passe du navigateur, est arrêté, même si personne ne le connaissait.' },
  ]

  const systems = [
    { name: 'Windows', text: 'Microsoft Defender est intégré et activé d’office. Windows est la cible préférée des pirates, parce que c’est le plus répandu. Pour la plupart des gens, Defender suffit, tant que Windows est à jour.' },
    { name: 'Mac', text: 'macOS a ses protections intégrées : il bloque les malwares connus et avertit avant d’ouvrir une appli d’un développeur non vérifié par Apple. Les Mac ne sont pas immunisés pour autant : les voleurs de mots de passe pour Mac sont en hausse.' },
    { name: 'Linux', text: 'Sur un ordinateur personnel, on n’en installe généralement pas : les logiciels viennent de la logithèque de la distribution, déjà vérifiés. Il existe des antivirus pour Linux, surtout utilisés sur les serveurs, par exemple pour analyser les pièces jointes des e-mails.' },
    { name: 'Android', text: 'Google Play Protect vérifie les applis. Le vrai risque, ce sont les applis installées en dehors du Play Store, par un fichier envoyé par SMS ou WhatsApp. Les applis « antivirus » du Play Store ajoutent peu, et certaines vivent surtout de la publicité.' },
    { name: 'iPhone', text: 'Chaque appli est enfermée dans sa bulle : aucune ne peut inspecter les autres, donc un « antivirus » pour iPhone ne peut pas en être un vrai. Ces applis vendent surtout un filtre de sites ou un VPN.' },
  ]
</script>

{#snippet doors()}
  <p>Un <strong>logiciel malveillant</strong> (en anglais <em>malware</em>), c’est un programme qui travaille contre toi. On dit souvent « virus », mais il y en a de plusieurs sortes :</p>
  <ul class="list">
    {#each malware as m}<li><strong>{m.name}</strong> {m.text}</li>{/each}
  </ul>
  <p>Pour entrer dans ton appareil, il a deux portes : une <strong>faille</strong>, c’est-à-dire une erreur dans un programme, ou <strong>toi</strong>, quand tu l’installes en le prenant pour autre chose. Les mises à jour ferment la première porte ; l’antivirus et ta prudence surveillent la seconde.</p>
{/snippet}

{#snippet why()}
  <p>Les logiciels sont écrits par des humains, et contiennent des erreurs. Certaines sont des <strong>failles</strong> : des portes mal fermées par lesquelles un pirate peut entrer, parfois sans que tu cliques sur rien.</p>
  <p>Quand les développeurs en découvrent une, ils la corrigent et publient une <strong>mise à jour</strong>. Mais dès que la correction est publiée, les pirates savent où chercher. Commence alors une course : ils visent tous les appareils qui n’ont pas encore mis à jour.</p>
  <p>Une mise à jour, c’est donc d’abord une serrure réparée, bien avant des nouveautés. C’est la protection la plus efficace, et elle est gratuite.</p>
  <p class="note">Pour aller plus loin : la vie d’une faille, de sa découverte à sa correction, est racontée dans le module « Open source, failles et mises à jour », section « Comprendre le code ».</p>
{/snippet}

{#snippet reflexes()}
  <div class="rule">
    <ul>
      <li>Active les <strong>mises à jour automatiques</strong> : système, navigateur, applis.</li>
      <li>Quand on te propose de <strong>redémarrer</strong> pour finir une mise à jour, fais-le : tant que tu n’as pas redémarré, la serrure n’est pas changée.</li>
      <li>Un appareil qui ne reçoit <strong>plus de mises à jour</strong> garde ses failles pour toujours. C’est le cas de Windows 10 depuis octobre 2025 (octobre 2027 pour les ordinateurs inscrits aux mises à jour prolongées, gratuites en Europe), et de beaucoup de vieux téléphones.</li>
      <li>Une vraie mise à jour arrive par les <strong>réglages</strong> ou la <strong>boutique d’applis</strong>. Un site qui te presse de télécharger une « mise à jour » est un piège.</li>
    </ul>
  </div>
{/snippet}

{#snippet how()}
  <p>Un <strong>antivirus</strong> examine les fichiers qui arrivent sur ton appareil et les programmes qui s’y lancent. Il a trois façons de repérer un malware :</p>
  <ul class="methods">
    {#each methods as m}
      <li>
        <span class="icon" aria-hidden="true">{m.icon}</span>
        <div><strong>{m.name}</strong><br>{m.text}</div>
      </li>
    {/each}
  </ul>
{/snippet}

{#snippet test()}
  <p>Soumets ces éléments à l’antivirus, et regarde ce qu’il en fait :</p>
  <Scanner />
{/snippet}

{#snippet limits()}
  <p>L’antivirus surveille des <strong>programmes</strong>. Une bonne partie des arnaques n’en utilisent aucun : elles visent <strong>toi</strong>.</p>
  <ul class="list">
    <li>Tu tapes ton mot de passe sur un faux site de banque.</li>
    <li>Un faux conseiller t’appelle et te fait valider un virement.</li>
    <li>Une boutique où tu as un compte se fait voler ses données.</li>
    <li>Tu installes toi-même une appli qui demande trop d’autorisations.</li>
  </ul>
  <p>Contre ça, aucun logiciel ne te remplace : il faut savoir repérer les pièges, comme dans les autres modules de cette section.</p>
  <p class="note">Contre le rançongiciel, la meilleure assurance reste une <strong>sauvegarde</strong> de tes fichiers importants sur un disque débranché ou dans un service en ligne : même chiffrés, tu les retrouves.</p>
{/snippet}

{#snippet bySystem()}
  <p>Bonne nouvelle : tous les systèmes récents ont déjà une protection intégrée, gratuite et mise à jour avec le reste.</p>
  <ul class="cards">
    {#each systems as s}<li><strong>{s.name}</strong><br>{s.text}</li>{/each}
  </ul>
{/snippet}

{#snippet free()}
  <ul class="list">
    <li><strong>L’antivirus intégré</strong> est gratuit, et les laboratoires de tests indépendants (AV-TEST, AV-Comparatives) classent Microsoft Defender parmi les bons. Certains antivirus payants détectent un peu plus de malwares dans ces tests : l’écart existe, mais il est faible.</li>
    <li><strong>Les versions payantes</strong> ajoutent surtout des extras : VPN, gestionnaire de mots de passe, contrôle parental, sauvegarde. Ça peut être utile, mais ça s’achète aussi séparément, et ça ne rend pas l’appareil invincible.</li>
    <li><strong>Les antivirus gratuits d’autres marques</strong> doivent bien gagner de l’argent : en te poussant vers la version payante, et parfois avec tes données. En 2024, Avast a été condamné aux États-Unis et en Tchéquie pour avoir revendu l’historique de navigation des utilisateurs de son antivirus.</li>
  </ul>
  <p class="note">Un seul antivirus à la fois : deux antivirus se gênent et ralentissent l’appareil. Quand tu en installes un autre, Windows met Defender en veille de lui-même.</p>
{/snippet}

{#snippet fakes()}
  <p>Les pirates se déguisent volontiers en antivirus, parce qu’on leur fait confiance :</p>
  <ul class="list">
    <li>Une page web affiche <strong>« Ton ordinateur est infecté ! 5 virus détectés »</strong>, avec une sirène et un numéro à appeler. C’est faux : un site ne peut pas analyser ton ordinateur. Ferme l’onglet, ou le navigateur, et n’appelle pas.</li>
    <li>Un e-mail annonce que ton <strong>abonnement antivirus a été renouvelé pour 299 €</strong>, avec un numéro pour annuler. Au téléphone, le « service client » te demande d’installer un programme pour te rembourser : il prend alors la main sur ton ordinateur.</li>
  </ul>
  <p class="note">Ton vrai antivirus te parle dans sa propre fenêtre ou dans les notifications du système, jamais depuis une page web.</p>
{/snippet}

{#snippet remember()}
  <div class="rule">
    <ul>
      <li><strong>Mets à jour</strong> sans attendre, et redémarre quand on te le demande : c’est la protection numéro un.</li>
      <li>L’<strong>antivirus</strong> repère les malwares par leur empreinte, leur réputation et leur comportement. Il en arrête beaucoup, pas tous.</li>
      <li>Il ne peut rien quand c’est <strong>toi</strong> qu’on trompe : faux site, faux conseiller, fausse alerte.</li>
      <li>L’antivirus <strong>intégré</strong> à ton système suffit à la plupart des gens. Un « gratuit » d’une autre marque se paie souvent autrement.</li>
    </ul>
  </div>
{/snippet}

<Steps
  title="Mises à jour et antivirus"
  steps={[
    { title: 'Comment un malware entre chez toi', body: doors },
    { title: 'Pourquoi mettre à jour ?', body: why },
    { title: 'Les bons réflexes de mise à jour', body: reflexes },
    { title: 'Comment un antivirus repère un malware', body: how },
    { title: 'À toi de tester', body: test },
    { title: 'Ce qu’un antivirus ne voit pas', body: limits },
    { title: 'Selon ton appareil', body: bySystem },
    { title: 'Gratuit ou payant ?', body: free },
    { title: 'Les faux antivirus', body: fakes },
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
  .methods, .cards {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.6rem;
  }
  .methods li {
    display: grid;
    grid-template-columns: 2rem 1fr;
    gap: 0.5rem;
  }
  .icon { font-size: 1.4rem; }
  .cards li {
    padding: 0.5rem 0.8rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
  }
  .rule {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    background: var(--accent-soft);
  }
  .rule ul { margin: 0; padding-left: 1.25rem; display: grid; gap: 0.5rem; }
  .note { color: var(--muted); margin: 0; }
</style>
