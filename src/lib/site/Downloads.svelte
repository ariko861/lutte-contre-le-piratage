<script>
  // Ce que le navigateur a vraiment téléchargé pour ce site, lu en direct
  // (Resource Timing : la liste que le navigateur tient lui-même).
  // `summary` : seulement le nombre de fichiers et l'heure du dernier.
  import { onMount } from 'svelte'

  let { summary = false } = $props()

  const nav = performance.getEntriesByType('navigation')[0]
  const loaded = nav?.loadEventEnd || 0

  let entries = $state([...(nav ? [nav] : []), ...performance.getEntriesByType('resource')])
  let now = $state(performance.now())

  onMount(() => {
    const obs = new PerformanceObserver((list) => (entries = [...entries, ...list.getEntries()]))
    obs.observe({ type: 'resource' })
    const timer = setInterval(() => (now = performance.now()), 1000)
    return () => {
      obs.disconnect()
      clearInterval(timer)
    }
  })

  function kind(e) {
    if (e.entryType === 'navigation') return 'la page HTML'
    const ext = new URL(e.name).pathname.split('.').pop()
    if (ext === 'js') return 'le programme JavaScript'
    if (ext === 'css') return 'la feuille de style'
    if (ext === 'woff2' || ext === 'woff') return 'une police d’écriture'
    if (['png', 'svg', 'jpg', 'webp'].includes(ext)) return 'une image'
    return 'un autre fichier'
  }

  function fileName(e) {
    const path = new URL(e.name).pathname
    return path === '/' ? '/' : path.split('/').pop()
  }

  const size = (e) => (e.encodedBodySize ? `${Math.max(1, Math.round(e.encodedBodySize / 1000))} ko` : '—')

  function ago(ms) {
    const s = Math.max(0, Math.round(ms / 1000))
    if (s < 60) return `${s} s`
    const m = Math.floor(s / 60)
    return m < 60 ? `${m} min ${s % 60} s` : `${Math.floor(m / 60)} h ${m % 60} min`
  }

  let total = $derived(Math.round(entries.reduce((n, e) => n + (e.encodedBodySize || 0), 0) / 1000))
  let last = $derived(Math.max(0, ...entries.map((e) => e.responseEnd)))
</script>

{#if !summary}
  <ul class="files">
    {#each entries as e}
      <li class:late={loaded && e.startTime > loaded}>
        <span class="kind">{kind(e)}</span>
        <code>{fileName(e)}</code>
        <span class="size">{size(e)}</span>
        {#if loaded && e.startTime > loaded}<span class="tag">plus tard, à la demande</span>{/if}
      </li>
    {/each}
  </ul>
{/if}
<p class="sum" aria-live="polite">
  <strong>{entries.length} fichier{entries.length > 1 ? 's' : ''}</strong>{total ? `, ${total} ko en tout` : ''}.
  Dernier arrivé il y a <strong>{ago(now - last)}</strong>.
</p>
{#if import.meta.env.DEV}
  <p class="dev">Mode développement : le site n’est pas encore assemblé en quelques fichiers, d’où cette longue liste.</p>
{/if}

<style>
  .files {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.35rem;
  }
  .files li {
    display: flex;
    flex-wrap: wrap;
    gap: 0.2rem 0.6rem;
    align-items: baseline;
    padding: 0.4rem 0.7rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
  }
  .files li.late { border-style: dashed; }
  .kind { font-weight: 700; }
  code {
    font-size: 0.8rem;
    color: var(--muted);
    overflow-wrap: anywhere;
  }
  .size { margin-left: auto; white-space: nowrap; }
  .tag {
    flex-basis: 100%;
    font-size: 0.85rem;
    color: var(--warn);
  }
  .sum, .dev { margin: 0; }
  .dev { color: var(--muted); font-size: 0.9rem; }
</style>
