<script>
  import UrlLesson from './lib/url/Lesson.svelte'
  import EmailLesson from './lib/email/Lesson.svelte'
  import WebLesson from './lib/web/Lesson.svelte'
  import CentralLesson from './lib/central/Lesson.svelte'
  import IaLesson from './lib/ia/Lesson.svelte'
  import DonneesLesson from './lib/donnees/Lesson.svelte'
  import Quiz from './lib/Quiz.svelte'
  import { themes, savedTheme, applyTheme } from './themes.js'
  import { urlQuestions } from './data/url-questions.js'
  import { emailQuestions } from './data/email-questions.js'
  import { webQuestions } from './data/web-questions.js'
  import { centralQuestions } from './data/central-questions.js'
  import { iaQuestions } from './data/ia-questions.js'
  import { donneesQuestions } from './data/donnees-questions.js'

  const modules = [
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
      id: 'web',
      title: '🌐 Comment fonctionne internet',
      desc: 'Serveurs, DNS, HTTPS : ce qui se passe quand tu ouvres une page.',
      Lesson: WebLesson,
      questions: webQuestions,
    },
    {
      id: 'central',
      title: '🏢 Centralisation : qui tient les clés ?',
      desc: 'E-mail ou WhatsApp : pourquoi dépendre d’une seule entreprise pose problème.',
      Lesson: CentralLesson,
      questions: centralQuestions,
    },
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
  ]

  let theme = $state(savedTheme())
  applyTheme(theme)

  const bestKey = (m) => `lcp.best.${m.id}`

  let screen = $state('home') // home | lesson | quiz | results
  let current = $state(modules[0])
  let result = $state(null)
  let best = $state(Object.fromEntries(modules.map((m) => [m.id, Number(localStorage.getItem(bestKey(m))) || 0])))
  let newRecord = $state(false)
  let run = $state(0) // change à chaque partie pour réinitialiser le quiz

  function finish(r) {
    result = r
    newRecord = r.score > best[current.id]
    if (newRecord) {
      best[current.id] = r.score
      localStorage.setItem(bestKey(current), String(r.score))
    }
    screen = 'results'
  }

  function lesson(m) {
    current = m
    screen = 'lesson'
  }

  function play(m = current) {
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
    <button class="brand" onclick={() => (screen = 'home')}>🛡️ Luttons contre le piratage</button>
    <label class="theme">
      Thème
      <select bind:value={theme} onchange={() => applyTheme(theme, true)}>
        {#each themes as t}<option value={t.id}>{t.label}</option>{/each}
      </select>
    </label>
  </header>

  {#if screen === 'home'}
    <section class="hero">
      <h1>Apprends à déjouer les pièges du web</h1>
      <p>Des petits jeux pour comprendre comment fonctionne internet et repérer les arnaques avant qu’il ne soit trop tard.</p>
    </section>

    <div class="modules">
      {#each modules as m}
        <article class="card module">
          <h2>{m.title}</h2>
          <p>{m.desc}</p>
          {#if best[m.id]}<p class="best">Meilleur score : <strong>{best[m.id]} pts</strong></p>{/if}
          <div class="actions">
            <button class="btn ghost" onclick={() => lesson(m)}>Leçon</button>
            <button class="btn" onclick={() => play(m)}>Jouer</button>
          </div>
        </article>
      {/each}
    </div>
  {:else if screen === 'lesson'}
    <current.Lesson onstart={() => play()} onback={() => (screen = 'home')} />
  {:else if screen === 'quiz'}
    {#key run}
      <Quiz questions={current.questions} onfinish={finish} />
    {/key}
  {:else if screen === 'results'}
    <section class="card results">
      <h2>Résultat : {current.title}</h2>
      <p class="big">{result.score} pts</p>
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
  .modules {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1rem;
    margin-top: 2rem;
  }
  .module h2 { font-size: 1.2rem; margin: 0; }
  .module p { margin: 0; }
  .module .actions { margin-top: auto; }
  .best { color: var(--muted); }
  .results { text-align: center; align-items: center; }
  .big {
    font-size: 3rem;
    font-weight: 800;
    margin: 0;
    color: var(--accent);
  }
  .record { font-weight: 700; color: var(--warn); }
</style>
