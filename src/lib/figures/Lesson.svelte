<script>
  // Leçon : quelques personnes qui ont voulu un numérique ouvert, libre et partagé.
  // Pour chacune : ce qu'elle a fait, ce qu'on lui doit au quotidien, et ce qui fait débat.
  import Steps from '../Steps.svelte'
  import Portrait from './Portrait.svelte'

  let { onstart, onback } = $props()
</script>

{#snippet intro()}
  <p>Le web, les logiciels libres, Wikipédia : rien de tout ça n’est tombé du ciel. Derrière, il y a des personnes qui ont fait un choix : <strong>partager</strong> plutôt que garder pour soi, <strong>ouvrir</strong> plutôt que verrouiller.</p>
  <p>Voici quelques-unes de ces figures. Pour chacune : ce qu’elle a fait, ce que tu lui dois sans le savoir, et ce qui fait débat. Ce ne sont pas des saints : plusieurs sont contestées, parfois à juste titre.</p>
{/snippet}

{#snippet otlet()}
  <Portrait
    name="Paul Otlet"
    when="Belgique, 1868-1944"
    did="Avec Henri La Fontaine, il crée à Bruxelles le Mundaneum : un immense fichier qui veut rassembler tout le savoir du monde, sur des millions de fiches. En 1934, il imagine qu’on pourra un jour consulter n’importe quel document depuis chez soi, sur un écran, à travers un réseau."
    owe="Une des premières idées de ce que deviendra le web, plus de cinquante ans avant lui. Le Mundaneum est aujourd’hui un musée, à Mons."
    debate="Son projet était fait de papier et de tiroirs : il est resté inachevé. On le présente parfois comme l’inventeur de Google, ce qui est exagéré : c’est un précurseur, pas un ingénieur du web."
  />
{/snippet}

{#snippet web()}
  <Portrait
    name="Tim Berners-Lee et Robert Cailliau"
    plural
    when="Royaume-Uni et Belgique, au CERN (Genève), 1989-1990"
    did="Tim Berners-Lee invente le web : les pages, les liens, les adresses (URL) et le premier navigateur. Robert Cailliau, ingénieur belge né à Tongres, l’aide à convaincre le CERN et à faire connaître le projet. En 1993, le CERN met le web dans le domaine public : n’importe qui peut l’utiliser, sans payer ni demander la permission."
    owe="Le web lui-même, et le fait qu’il n’appartienne à personne. S’il avait été payant, d’autres réseaux fermés l’auraient sans doute emporté."
    debate="Berners-Lee regrette aujourd’hui que le web soit dominé par quelques géants. Il défend Solid, un projet où chacun garderait ses données dans un « coffre » personnel. Le projet avance lentement."
  />
{/snippet}

{#snippet stallman()}
  <Portrait
    name="Richard Stallman"
    when="États-Unis, né en 1953"
    did="Programmeur au MIT, il lance en 1983 le projet GNU : écrire un système complet de logiciels libres. Il définit quatre libertés : utiliser un programme, l’étudier, le modifier et le partager. Sa licence GPL oblige ceux qui distribuent une version modifiée d’un logiciel à la partager à leur tour, avec les mêmes libertés."
    owe="L’idée même de logiciel libre, et une grande partie des outils qui font tourner les serveurs d’internet."
    debate="Ses prises de position, notamment sur les femmes et sur une affaire d’abus sexuels, ont été vivement critiquées. Il a quitté la présidence de sa fondation en 2019. Son retour à son conseil d’administration en 2021 a de nouveau divisé la communauté."
  />
{/snippet}

{#snippet torvalds()}
  <Portrait
    name="Linus Torvalds"
    when="Finlande, né en 1969"
    did="En 1991, étudiant à Helsinki, il annonce sur un forum un petit système d’exploitation, « juste un passe-temps, rien de gros ni de professionnel ». C’est Linux. Des milliers de bénévoles et d’entreprises le développent ensuite ensemble. En 2005, il crée aussi Git, l’outil qu’utilisent presque tous les programmeurs pour travailler à plusieurs sur un même code."
    owe="Android est construit sur Linux, comme la plupart des serveurs du web et tous les plus puissants supercalculateurs du monde. Tu t’en sers probablement tous les jours sans le voir."
    debate="Ses messages étaient connus pour leur brutalité envers les autres développeurs. En 2018, il s’en est excusé et a pris une pause pour, selon ses mots, changer de comportement."
  />
{/snippet}

{#snippet wikipedia()}
  <Portrait
    name="Jimmy Wales et Larry Sanger"
    plural
    when="États-Unis, 2001"
    did="Ils lancent Wikipédia, une encyclopédie que tout le monde peut écrire et corriger. L’idée paraît folle : qui ferait confiance à un texte écrit par des inconnus ? Vingt-cinq ans plus tard, c’est l’un des sites les plus consultés au monde, sans publicité, financé par des dons."
    owe="Un savoir gratuit, dans plus de 300 langues, qui ne te piste pas pour te vendre quelque chose."
    debate="Larry Sanger a quitté le projet en 2002 et le critique aujourd’hui, en lui reprochant un manque de neutralité. Wikipédia reste aussi très inégale selon les sujets et les langues, et ses contributeurs sont surtout des hommes."
  />
{/snippet}

{#snippet lessig()}
  <Portrait
    name="Lawrence Lessig"
    when="États-Unis, né en 1961"
    did="Professeur de droit, il cofonde en 2001 Creative Commons : des licences simples qui permettent à un auteur de dire à l’avance « tu peux réutiliser mon travail, à telle condition », par exemple en citant son nom."
    owe="Les textes de Wikipédia, des millions de photos, de cours et de musiques que tu peux réutiliser légalement, sans demander la permission à chaque fois."
    debate="Pour certains, ces licences ne vont pas assez loin ; pour d’autres, elles fragilisent le revenu des artistes. Et elles ne protègent pas contre une réutilisation à laquelle personne ne pensait : l’entraînement des IA."
  />
{/snippet}

{#snippet zimmermann()}
  <Portrait
    name="Phil Zimmermann"
    when="États-Unis, né en 1954"
    did="En 1991, il publie gratuitement PGP, un logiciel qui permet à n’importe qui de chiffrer ses e-mails. Le gouvernement américain, qui considère alors le chiffrement puissant comme une arme, ouvre une enquête contre lui pour « exportation d’armes ». Pour montrer l’absurdité de la règle, il publie le code de PGP dans un livre imprimé : un livre, ça, on a le droit de l’exporter. L’enquête est classée sans suite en 1996."
    owe="L’idée que le chiffrement n’est pas réservé aux militaires et aux banques. Les messageries chiffrées d’aujourd’hui en héritent."
    debate="La question qu’il a posée n’est toujours pas réglée : des gouvernements, y compris en Europe, demandent régulièrement un moyen de lire les messages chiffrés pour lutter contre la criminalité."
  />
{/snippet}

{#snippet swartz()}
  <Portrait
    name="Aaron Swartz"
    when="États-Unis, 1986-2013"
    did="À 14 ans, il participe à la création du format RSS, qui permet de suivre des sites sans les visiter. Il contribue ensuite à Creative Commons, puis à Reddit. Militant pour le libre accès au savoir, il télécharge en 2010 et 2011 des millions d’articles scientifiques depuis le réseau du MIT. Poursuivi par la justice américaine, il risque jusqu’à 35 ans de prison. Il met fin à ses jours en janvier 2013, à 26 ans."
    owe="En 2012, il est l’une des figures de la mobilisation contre SOPA, une loi américaine qui aurait permis de bloquer des sites entiers. La version anglaise de Wikipédia ferme une journée en protestation, et la loi est abandonnée."
    debate="Pour ses défenseurs, la recherche payée par l’argent public devrait être accessible à tous, et les poursuites étaient disproportionnées. Pour d’autres, il a enfreint la loi et les conditions d’accès, quelles que soient ses intentions. Sa mort a relancé le mouvement pour le libre accès aux publications scientifiques."
  />
  <p class="note">Si tu traverses une période difficile, le Centre de prévention du suicide répond gratuitement, jour et nuit, au <strong>0800 32 123</strong>.</p>
{/snippet}

{#snippet snowden()}
  <Portrait
    name="Edward Snowden"
    when="États-Unis, né en 1983"
    did="Employé d’un sous-traitant de la NSA, le service de renseignement américain, il transmet en 2013 à des journalistes des milliers de documents secrets. Ils révèlent une surveillance de masse : des communications du monde entier collectées, parfois avec l’aide des grandes entreprises du numérique."
    owe="Ses révélations ont accéléré la généralisation du chiffrement : HTTPS sur presque tous les sites, le chiffrement de bout en bout dans les messageries."
    debate="Lanceur d’alerte pour les uns, traître pour les autres : il est poursuivi aux États-Unis pour espionnage. Il vit en Russie depuis 2013 et en a obtenu la nationalité en 2022, ce que beaucoup lui reprochent."
  />
{/snippet}

{#snippet schrems()}
  <Portrait
    name="Max Schrems"
    when="Autriche, né en 1987"
    did="Étudiant en droit, il demande en 2011 à Facebook toutes les données qu’il a sur lui. Il reçoit plus de 1 200 pages. Il porte plainte, et va jusqu’à la Cour de justice de l’Union européenne, qui annule en 2015, puis en 2020, les accords permettant d’envoyer facilement les données des Européens aux États-Unis."
    owe="La preuve que le droit d’accès à tes données (voir le module « Bases de données ») n’est pas qu’une formalité. Son association, noyb, continue d’attaquer les entreprises qui ne respectent pas le RGPD."
    debate="En 2023, la Commission européenne a adopté un nouveau cadre pour ces transferts. Un premier recours contre lui a été rejeté en 2025, mais Schrems le juge aussi fragile que les précédents ; d’autres estiment que ces annulations à répétition créent surtout de l’insécurité pour les entreprises."
  />
{/snippet}

{#snippet others()}
  <p>Tu as remarqué : surtout des hommes. C’est le reflet d’un milieu longtemps très masculin, pas d’un manque de femmes qui ont compté. Quelques-unes, parmi d’autres :</p>
  <ul class="list">
    <li><strong>Elizabeth Feinler</strong> : dans les années 1970 et 1980, son équipe tient l’annuaire du réseau ancêtre d’internet, et met en place les terminaisons <code>.com</code>, <code>.org</code>, <code>.gov</code>…</li>
    <li><strong>Radia Perlman</strong> : au milieu des années 1980, elle invente une méthode qui permet de relier de nombreux équipements d’un réseau local sans que les messages tournent en rond. On la surnomme parfois « la mère d’internet », un titre qu’elle trouve elle-même exagéré.</li>
    <li><strong>Mitchell Baker</strong> : elle a longtemps dirigé Mozilla, qui publie Firefox, l’un des rares navigateurs indépendants des géants du web, même si l’essentiel des revenus de Mozilla vient d’un contrat avec Google.</li>
  </ul>
  <p>Et beaucoup de noms qu’on ne retient pas : des milliers de bénévoles qui écrivent du code libre, corrigent Wikipédia ou traduisent des logiciels.</p>
{/snippet}

{#snippet remember()}
  <div class="rule">
    <ul>
      <li>Le web, les logiciels libres et Wikipédia sont nés de <strong>choix</strong> : partager plutôt que vendre, ouvrir plutôt que fermer.</li>
      <li>Ces choix ont été <strong>défendus</strong>, parfois au tribunal, parfois au prix fort.</li>
      <li>Ces figures ne sont pas des héros sans défaut : on peut reconnaître ce qu’on leur doit sans tout approuver.</li>
    </ul>
  </div>
  <p>Un web ouvert n’est pas acquis. Chaque fois que tu utilises un logiciel libre, que tu donnes à Wikipédia ou que tu choisis un service qui respecte tes données, tu fais un peu le même choix qu’eux.</p>
{/snippet}

<Steps
  title="Les figures du web libre"
  steps={[
    { title: 'Des choix, et des personnes', body: intro },
    { title: 'Un rêve belge, avant le web', body: otlet },
    { title: 'Le web, offert à tous', body: web },
    { title: 'Le logiciel libre', body: stallman },
    { title: 'Linux, « juste un passe-temps »', body: torvalds },
    { title: 'Une encyclopédie écrite par tous', body: wikipedia },
    { title: 'Partager, avec des règles simples', body: lessig },
    { title: 'Le chiffrement pour tout le monde', body: zimmermann },
    { title: 'Le savoir libre, à quel prix ?', body: swartz },
    { title: 'La surveillance révélée', body: snowden },
    { title: 'Un étudiant contre Facebook', body: schrems },
    { title: 'Et beaucoup d’autres', body: others },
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
