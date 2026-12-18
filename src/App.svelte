<script>
  import UrlLesson from './lib/url/Lesson.svelte'
  import EmailLesson from './lib/email/Lesson.svelte'
  import WebLesson from './lib/web/Lesson.svelte'
  import BddLesson from './lib/bdd/Lesson.svelte'
  import MdpLesson from './lib/mdp/Lesson.svelte'
  import CentralLesson from './lib/central/Lesson.svelte'
  import GratuitLesson from './lib/gratuit/Lesson.svelte'
  import IaLesson from './lib/ia/Lesson.svelte'
  import DonneesLesson from './lib/donnees/Lesson.svelte'
  import CodeLesson from './lib/code/Lesson.svelte'
  import LibreLesson from './lib/libre/Lesson.svelte'
  import SiteLesson from './lib/site/Lesson.svelte'
  import AppareilLesson from './lib/appareil/Lesson.svelte'
  import OsLesson from './lib/os/Lesson.svelte'
  import Quiz from './lib/Quiz.svelte'
  import { themes, savedTheme, applyTheme } from './themes.js'
  import { urlQuestions } from './data/url-questions.js'
  import { emailQuestions } from './data/email-questions.js'
  import { webQuestions } from './data/web-questions.js'
  import { bddQuestions } from './data/bdd-questions.js'
  import { mdpQuestions } from './data/mdp-questions.js'
  import { centralQuestions } from './data/central-questions.js'
  import { gratuitQuestions } from './data/gratuit-questions.js'
  import { iaQuestions } from './data/ia-questions.js'
  import { donneesQuestions } from './data/donnees-questions.js'
  import { codeQuestions } from './data/code-questions.js'
  import { libreQuestions } from './data/libre-questions.js'
  import { siteQuestions } from './data/site-questions.js'
  import { appareilQuestions } from './data/appareil-questions.js'
  import { osQuestions } from './data/os-questions.js'

  // Les modules de la page d’accueil, rangés par section
  const sections = [
    {
      title: 'L’indispensable pour te protéger',
      desc: 'Repérer les pièges les plus courants, et protéger tes comptes et tes appareils.',
      modules: [
        {
          id: 'url',
          title: '🔗 Lire une URL',
          desc: 'Repère le vrai propriétaire d’un site, même quand l’adresse est déguisée.',
          Lesson: UrlLesson,
          questions: urlQuestions,
        },
        {
          id: 'email',
          title: '✉️ Repérer un e-mail suspect',
          desc: 'Expéditeur, liens, urgence : trouve les indices d’un e-mail piégé.',
          Lesson: EmailLesson,
          questions: emailQuestions,
        },
        {
          id: 'bdd',
          title: '🗄️ Tes données dans les bases de données',
          desc: 'Où vont tes données quand tu crées un compte, ce qu’est une fuite, et ce que le RGPD te permet.',
          Lesson: BddLesson,
          questions: bddQuestions,
        },
        {
          id: 'mdp',
          title: '🔑 Mots de passe et double vérification',
          desc: 'Comment les pirates trouvent un mot de passe, et comment rendre ton compte imprenable.',
          Lesson: MdpLesson,
          questions: mdpQuestions,
        },
        {
          id: 'appareil',
          title: '🛡️ Mises à jour et antivirus',
          desc: 'Pourquoi mettre à jour, ce que fait vraiment un antivirus, et s’il t’en faut un, gratuit ou payant.',
          Lesson: AppareilLesson,
          questions: appareilQuestions,
        },
      ],
    },
    {
      title: 'Comment marche le numérique',
      desc: 'Ce qui se passe derrière l’écran : internet, ton ordinateur, ton téléphone.',
      modules: [
        {
          id: 'web',
          title: '🌐 Comment fonctionne internet',
          desc: 'Serveurs, DNS, HTTPS : ce qui se passe quand tu ouvres une page.',
          Lesson: WebLesson,
          questions: webQuestions,
        },
        {
          id: 'os',
          title: '💻 Windows, macOS, Linux, Android…',
          desc: 'Ce qu’est un système d’exploitation, ce qui les distingue, et qui décide de ce que tu installes.',
          Lesson: OsLesson,
          questions: osQuestions,
        },
      ],
    },
    {
      title: 'L’intelligence artificielle',
      desc: 'Ce qu’est une IA, ce qu’elle change, et ce qu’elle fait de tes données.',
      modules: [
        {
          id: 'ia',
          title: '🤖 Et l’IA dans tout ça ?',
          desc: 'Ce que l’intelligence artificielle change aux arnaques, et ce qu’elle ne change pas.',
          Lesson: IaLesson,
          questions: iaQuestions,
        },
        {
          id: 'donnees',
          title: '🔌 L’IA, tes fichiers et tes e-mails',
          desc: 'Claude Code, connecteurs : ce qui part sur des serveurs, et ce qu’on peut en faire.',
          Lesson: DonneesLesson,
          questions: donneesQuestions,
        },
      ],
    },
    {
      title: 'Comprendre le code',
      desc: 'La logique commune à tous les programmes, pour comprendre ensuite d’où viennent les failles.',
      modules: [
        {
          id: 'code',
          title: '🧩 Les bases du code',
          desc: 'Variables, SI, ET, OU, boucles : les briques de tous les langages, en pseudo-code.',
          Lesson: CodeLesson,
          questions: codeQuestions,
        },
        {
          id: 'libre',
          title: '🧱 Open source, failles et mises à jour',
          desc: 'Les briques partagées du numérique, ce qu’est une faille, et pourquoi mettre à jour vite.',
          Lesson: LibreLesson,
          questions: libreQuestions,
        },
      ],
    },
    {
      title: 'Qui contrôle nos outils ?',
      desc: 'Le côté politique du numérique : à qui on confie nos échanges.',
      modules: [
        {
          id: 'central',
          title: '🏢 Centralisation : qui tient les clés ?',
          desc: 'E-mail ou WhatsApp : pourquoi dépendre d’une seule entreprise pose problème.',
          Lesson: CentralLesson,
          questions: centralQuestions,
        },
        {
          id: 'gratuit',
          title: '💸 Le « gratuit » et tes données',
          desc: 'Qui paie les services gratuits, comment se construit ton profil, et comment limiter le pistage.',
          Lesson: GratuitLesson,
          questions: gratuitQuestions,
        },
        {
          id: 'democratie',
          title: '🗳️ Démocratie et numérique',
          desc: 'Bulles, mobilisations, plateformes toutes-puissantes : ce qu’en disent les chercheurs, et un jeu sans bonne réponse.',
          load: () => import('./lib/democratie/Lesson.svelte'),
          experimental: true,
        },
      ],
    },
    {
      title: 'Culture : l’histoire du numérique',
      desc: 'Les personnes et les idées qui ont fait nos outils.',
      modules: [
        {
          id: 'pionniers',
          title: '🧮 Les pionniers de l’informatique',
          desc: 'Ada Lovelace, Alan Turing, Grace Hopper… de la machine à cartes perforées à la naissance d’internet.',
          load: () => import('./lib/pionniers/Lesson.svelte'),
          experimental: true,
        },
        {
          id: 'codes',
          title: '🔐 Codes secrets, de César à HTTPS',
          desc: 'Casse le code de César, découvre Enigma et comprends le cadenas de ton navigateur.',
          load: () => import('./lib/codes/Lesson.svelte'),
          quiz: () => import('./data/codes-questions.js').then((q) => q.codesQuestions),
          experimental: true,
        },
        {
          id: 'figures',
          title: '🧑‍💻 Les figures du web libre',
          desc: 'Berners-Lee, Stallman, Torvalds, Swartz, Snowden… ce qu’on leur doit, et ce qui fait débat.',
          load: () => import('./lib/figures/Lesson.svelte'),
          experimental: true,
        },
      ],
    },
    {
      title: 'Et ce site, comment marche-t-il ?',
      desc: 'Un coup d’œil dans les coulisses de la page que tu regardes.',
      modules: [
        {
          id: 'site',
          title: '🪞 Comment marche ce site ?',
          desc: 'Un programme téléchargé en une fois, qui ne parle plus au serveur. Avec son vrai code.',
          Lesson: SiteLesson,
          questions: siteQuestions,
        },
      ],
    },
  ]

  // Un module `experimental` n'apparaît qu'avec le lien `?mode=experimental`.
  // Sa leçon (`load`) et son quiz éventuel (`quiz`) sont chargés à part :
  // les autres visiteurs ne les téléchargent pas.
  // Caché, pas secret : le fichier reste sur le serveur.
  const experimental = new URLSearchParams(location.search).get('mode') === 'experimental'
  const shown = sections
    .map((s) => ({ ...s, modules: s.modules.filter((m) => experimental || !m.experimental) }))
    .filter((s) => s.modules.length)
  const modules = shown.flatMap((s) => s.modules)

  let theme = $state(savedTheme())
  applyTheme(theme)

  const bestKey = (m) => `lcp.best.${m.id}`
  // Le meilleur score est noté « points/maximum », par exemple « 800/1000 ».
  function readBest(m) {
    const [score, max] = (localStorage.getItem(bestKey(m)) ?? '').split('/').map(Number)
    return max ? { score, max } : null
  }

  let screen = $state('home') // home | lesson | quiz | results
  let current = $state(modules[0])
  let result = $state(null)
  let best = $state(Object.fromEntries(modules.map((m) => [m.id, readBest(m)])))
  let newRecord = $state(false)
  let run = $state(0) // change à chaque partie pour réinitialiser le quiz

  function finish(r) {
    result = r
    newRecord = r.score > (best[current.id]?.score ?? 0)
    if (newRecord) {
      best[current.id] = { score: r.score, max: r.max }
      localStorage.setItem(bestKey(current), `${r.score}/${r.max}`)
    }
    screen = 'results'
  }

  // Charge la leçon et le quiz d'un module en test, la première fois.
  async function ready(m) {
    if (m.load) m.Lesson ??= (await m.load()).default
    if (m.quiz) m.questions ??= await m.quiz()
  }

  async function lesson(m) {
    await ready(m)
    current = m
    screen = 'lesson'
  }

  async function play(m = current) {
    await ready(m)
    current = m
    run += 1
    screen = 'quiz'
  }

  function message(r) {
    const ratio = r.correct / r.total
    if (ratio === 1) return 'Sans faute ! Les pirates vont devoir se lever tôt.'
    if (ratio >= 0.75) return 'Très bon réflexe. Relis les explications des questions ratées.'
    if (ratio >= 0.5) return 'Pas mal ! Revois la leçon et retente ta chance.'
    return 'Les pièges sont bien cachés. Relis la leçon, puis réessaie.'
  }
</script>

<main>
  <header class="top">
    {#if theme === 'henallux'}
      <img class="logo" src="{import.meta.env.BASE_URL}logo-henallux.png" alt="Hénallux, Haute École de Namur-Liège-Luxembourg" width="64" height="68" />
    {/if}
    <button class="brand" onclick={() => (screen = 'home')}>🛡️ Luttons contre le piratage</button>
    <label class="theme">
      Thème
      <select bind:value={theme} onchange={() => applyTheme(theme, true)}>
        {#each themes.filter((t) => !t.hidden || t.id === theme) as t}<option value={t.id}>{t.label}</option>{/each}
      </select>
    </label>
  </header>

  {#if screen === 'home'}
    <section class="hero">
      <h1>Apprends à déjouer les pièges du web</h1>
      <p>Des petits jeux pour comprendre comment fonctionne internet et repérer les arnaques avant qu’il ne soit trop tard.</p>
    </section>

    {#each shown as s}
      <section class="section">
        <h2>{s.title}</h2>
        <p class="section-desc">{s.desc}</p>
        <div class="modules">
          {#each s.modules as m}
            <article class="card module">
              <h3>{m.title}</h3>
              {#if m.experimental}<p class="badge">🧪 En test</p>{/if}
              <p>{m.desc}</p>
              {#if best[m.id]}<p class="best">Meilleur score : <strong>{best[m.id].score} / {best[m.id].max} pts</strong></p>{/if}
              <div class="actions">
                <button class="btn ghost" onclick={() => lesson(m)}>Leçon</button>
                {#if m.questions || m.quiz}<button class="btn" onclick={() => play(m)}>Jouer</button>{/if}
              </div>
            </article>
          {/each}
        </div>
      </section>
    {/each}
  {:else if screen === 'lesson'}
    <current.Lesson onstart={current.questions ? () => play() : undefined} onback={() => (screen = 'home')} />
  {:else if screen === 'quiz'}
    {#key run}
      <Quiz questions={current.questions} onfinish={finish} />
    {/key}
  {:else if screen === 'results'}
    <section class="card results">
      <h2>Résultat : {current.title}</h2>
      <p class="big">{result.score} / {result.max} pts</p>
      <p>{result.correct} bonne{result.correct > 1 ? 's' : ''} réponse{result.correct > 1 ? 's' : ''} sur {result.total}</p>
      {#if newRecord}<p class="record">🏆 Nouveau record !</p>{/if}
      <p>{message(result)}</p>
      <div class="actions">
        <button class="btn ghost" onclick={() => (screen = 'lesson')}>Revoir la leçon</button>
        <button class="btn" onclick={() => play()}>Rejouer</button>
      </div>
    </section>
  {/if}
</main>

<style>
  .top {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
  }
  /* Logo de la charte, sans modification ; marge = zone d'exclusion */
  .logo {
    display: block;
    width: 64px;
    height: auto;
    margin: 0.5rem;
  }
  .logo + .brand { margin-right: auto; }
  .theme {
    display: flex;
    gap: 0.4rem;
    align-items: center;
    color: var(--muted);
    font-size: 0.9rem;
  }
  .theme select {
    font: inherit;
    color: var(--text);
    background: var(--surface);
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-sm);
    padding: 0.2rem 0.4rem;
  }
  .brand {
    font: inherit;
    font-weight: 700;
    background: none;
    border: none;
    padding: 0;
    color: var(--text);
    cursor: pointer;
  }
  .hero h1 {
    font-size: clamp(1.8rem, 5vw, 2.6rem);
    line-height: 1.15;
    margin-bottom: 0.5rem;
  }
  .hero p {
    color: var(--muted);
    font-size: 1.1rem;
    margin-top: 0;
  }
  .section { margin-top: 2.5rem; }
  .section > h2 { font-size: 1.5rem; margin: 0; }
  .section-desc { color: var(--muted); margin: 0.25rem 0 0; }
  .modules {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1rem;
    margin-top: 1rem;
  }
  .module h3 { font-size: 1.2rem; margin: 0; }
  .module p { margin: 0; }
  .module .actions { margin-top: auto; }
  .best { color: var(--muted); }
  .badge { color: var(--warn); font-size: 0.9rem; font-weight: 600; }
  .results { text-align: center; align-items: center; }
  .big {
    font-size: 3rem;
    font-weight: 800;
    margin: 0;
    color: var(--accent);
  }
  .record { font-weight: 700; color: var(--warn); }
</style>
