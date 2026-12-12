<script>
  import Lesson from './lib/url/Lesson.svelte'
  import Quiz from './lib/Quiz.svelte'
  import { urlQuestions } from './data/url-questions.js'

  const BEST_KEY = 'lcp.best.url'

  let screen = $state('home') // home | lesson | quiz | results
  let result = $state(null)
  let best = $state(Number(localStorage.getItem(BEST_KEY)) || 0)
  let newRecord = $state(false)
  let run = $state(0) // change à chaque partie pour réinitialiser le quiz

  function finish(r) {
    result = r
    newRecord = r.score > best
    if (newRecord) {
      best = r.score
      localStorage.setItem(BEST_KEY, String(best))
    }
    screen = 'results'
  }

  function play() {
    run += 1
    screen = 'quiz'
  }

  function message(r) {
    const ratio = r.correct / r.total
    if (ratio === 1) return 'Sans faute ! Les pirates vont devoir se lever tôt.'
    if (ratio >= 0.75) return 'Très bon réflexe. Relis les explications des questions ratées.'
    if (ratio >= 0.5) return 'Pas mal ! Revois la règle d’or et retente ta chance.'
    return 'Les pièges sont bien cachés. Relis la leçon, puis réessaie.'
  }
</script>

<main>
  <header class="top">
    <button class="brand" onclick={() => (screen = 'home')}>🛡️ Luttons contre le piratage</button>
  </header>

  {#if screen === 'home'}
    <section class="hero">
      <h1>Apprends à déjouer les pièges du web</h1>
      <p>Des petits jeux pour comprendre comment fonctionne internet et repérer les arnaques avant qu’il ne soit trop tard.</p>
    </section>

    <div class="modules">
      <article class="card module">
        <h2>🔗 Lire une URL</h2>
        <p>Repère le vrai propriétaire d’un site, même quand l’adresse est déguisée.</p>
        {#if best}<p class="best">Meilleur score : <strong>{best} pts</strong></p>{/if}
        <div class="actions">
          <button class="btn ghost" onclick={() => (screen = 'lesson')}>Leçon</button>
          <button class="btn" onclick={play}>Jouer</button>
        </div>
      </article>
      <article class="card module soon">
        <h2>🌐 Comment fonctionne internet</h2>
        <p>Adresses IP, DNS, HTTPS : ce qui se passe quand tu ouvres une page.</p>
        <p class="badge">Bientôt</p>
      </article>
      <article class="card module soon">
        <h2>✉️ Repérer un e-mail suspect</h2>
        <p>Expéditeur, liens, urgence : trouve les indices d’un e-mail piégé.</p>
        <p class="badge">Bientôt</p>
      </article>
    </div>
  {:else if screen === 'lesson'}
    <Lesson onstart={play} onback={() => (screen = 'home')} />
  {:else if screen === 'quiz'}
    {#key run}
      <Quiz questions={urlQuestions} onfinish={finish} />
    {/key}
  {:else if screen === 'results'}
    <section class="card results">
      <h2>Résultat</h2>
      <p class="big">{result.score} pts</p>
      <p>{result.correct} bonne{result.correct > 1 ? 's' : ''} réponse{result.correct > 1 ? 's' : ''} sur {result.total}</p>
      {#if newRecord}<p class="record">🏆 Nouveau record !</p>{/if}
      <p>{message(result)}</p>
      <div class="actions">
        <button class="btn ghost" onclick={() => (screen = 'lesson')}>Revoir la leçon</button>
        <button class="btn" onclick={play}>Rejouer</button>
      </div>
    </section>
  {/if}
</main>

<style>
  .top {
    margin-bottom: 1.5rem;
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
  .soon { opacity: 0.6; }
  .badge {
    margin-top: auto !important;
    align-self: flex-start;
    font-size: 0.85rem;
    font-weight: 600;
    padding: 0.2rem 0.6rem;
    border-radius: 999px;
    background: var(--line);
  }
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
