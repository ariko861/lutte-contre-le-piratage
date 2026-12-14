<script>
  import DomainPick from './url/DomainPick.svelte'
  import SafeOrTrap from './url/SafeOrTrap.svelte'
  import SpotClues from './email/SpotClues.svelte'
  import EmailVerdict from './email/EmailVerdict.svelte'
  import Order from './web/Order.svelte'
  import Choice from './web/Choice.svelte'
  import Sort from './central/Sort.svelte'

  // 100 points par bonne réponse. Une réponse partielle (fraction entre 0 et 1)
  // rapporte sa part des 100 points.
  const BASE = 100

  const components = {
    pick: DomainPick,
    'safe-or-trap': SafeOrTrap,
    spot: SpotClues,
    verdict: EmailVerdict,
    order: Order,
    choice: Choice,
    sort: Sort,
  }

  let { questions, onfinish } = $props()

  let index = $state(0)
  let score = $state(0)
  let correctCount = $state(0)
  let answered = $state(false)
  let lastCorrect = $state(false)
  let lastPoints = $state(0)

  let question = $derived(questions[index])
  let Current = $derived(components[question.type])
  let isLast = $derived(index === questions.length - 1)
  const max = questions.length * BASE

  // result : true / false, ou une fraction entre 0 et 1.
  function onanswer(result) {
    const ratio = Number(result)
    answered = true
    lastCorrect = ratio === 1
    if (lastCorrect) correctCount += 1
    lastPoints = Math.round(BASE * ratio)
    score += lastPoints
  }

  function next() {
    if (isLast) {
      onfinish({ score, max, correct: correctCount, total: questions.length })
      return
    }
    index += 1
    answered = false
  }
</script>

<section class="card">
  <header class="hud">
    <span>Question {index + 1} / {questions.length}</span>
    <span class="score">{score} / {max} pts</span>
  </header>
  <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax={questions.length} aria-valuenow={index + (answered ? 1 : 0)}>
    <div style:width="{((index + (answered ? 1 : 0)) / questions.length) * 100}%"></div>
  </div>

  {#key index}
    <Current {question} {answered} {onanswer} />
  {/key}

  <div aria-live="polite">
    {#if answered}
      <div class="feedback" class:ok={lastCorrect} class:partial={!lastCorrect && lastPoints > 0}>
        <p class="verdict">
          {#if lastCorrect}Bien vu ! +{lastPoints} pts{:else if lastPoints}Presque ! +{lastPoints} pts{:else}Raté…{/if}
        </p>
        <p>{question.explanation}</p>
        <button class="btn" onclick={next}>
          {isLast ? 'Voir mon score' : 'Question suivante →'}
        </button>
      </div>
    {/if}
  </div>
</section>

<style>
  .hud {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: 600;
  }
  .score { font-variant-numeric: tabular-nums; }
  .progress {
    height: 6px;
    border-radius: 3px;
    background: var(--line);
    overflow: hidden;
  }
  .progress div {
    height: 100%;
    background: var(--accent);
    transition: width 0.3s;
  }
  .feedback {
    padding: 1rem 1.25rem;
    border-radius: var(--radius);
    border: 2px solid var(--bad);
    background: var(--bad-soft);
  }
  .feedback.ok {
    border-color: var(--good);
    background: var(--good-soft);
  }
  .feedback.partial {
    border-color: var(--warn);
    background: var(--accent-soft);
  }
  .verdict {
    margin-top: 0;
    font-size: 1.2rem;
    font-weight: 700;
  }
</style>
