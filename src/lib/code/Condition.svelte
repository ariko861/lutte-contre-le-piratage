<script>
  // Schéma : un SI … ALORS … SINON. Un interrupteur par condition (vrai / faux).
  // Avec deux conditions, on choisit l'opérateur (`ops`, ex. ['ET', 'OU'])
  // et un tableau montre tous les cas possibles.
  // conds : [{ t, short }] ; `t` s'écrit dans le code, `short` sert d'en-tête au tableau.
  import Code from './Code.svelte'

  let { conds, ops = [], yes, no } = $props()

  // svelte-ignore state_referenced_locally
  let values = $state(conds.map(() => true))
  // svelte-ignore state_referenced_locally
  let op = $state(ops[0])

  const test = (vals) => (op === 'OU' ? vals.some(Boolean) : vals.every(Boolean))
  let ok = $derived(test(values))

  let code = $derived(
    [
      ...conds.map((c, i) => (i === 0 ? `SI ${c.t}` : `   ${op} ${c.t}`) + (i === conds.length - 1 ? ' ALORS' : '')),
      `    ${yes}`,
      'SINON',
      `    ${no}`,
      'FIN SI',
    ].join('\n'),
  )
  let active = $derived([ok ? conds.length : conds.length + 2])

  // Toutes les combinaisons de vrai / faux, pour le tableau (deux conditions).
  const cases = [
    [true, true],
    [true, false],
    [false, true],
    [false, false],
  ]
  const same = (a, b) => a.every((v, i) => v === b[i])
</script>

<figure class="cond">
  {#if ops.length > 1}
    <div class="tabs" role="group" aria-label="Choisis le mot qui relie les conditions">
      {#each ops as o}
        <button class="tab" aria-pressed={o === op} onclick={() => (op = o)}>{o}</button>
      {/each}
    </div>
  {/if}

  <Code {code} {active} />

  <div class="switches">
    {#each conds as c, i}
      <button class="switch" class:yes={values[i]} aria-pressed={values[i]} onclick={() => (values[i] = !values[i])}>
        <span>{c.t.charAt(0).toUpperCase() + c.t.slice(1)}</span>
        <strong>{values[i] ? '✔ vrai' : '✘ faux'}</strong>
      </button>
    {/each}
  </div>

  <p class="result" class:ok aria-live="polite">→ Le programme va {ok ? yes : no}.</p>

  {#if conds.length === 2}
    <table>
      <caption>Tous les cas avec {op}</caption>
      <thead>
        <tr><th scope="col">{conds[0].short}</th><th scope="col">{conds[1].short}</th><th scope="col">Résultat</th></tr>
      </thead>
      <tbody>
        {#each cases as k}
          <tr class:current={same(k, values)}>
            <td>{k[0] ? '✔' : '✘'}</td>
            <td>{k[1] ? '✔' : '✘'}</td>
            <td class:good={test(k)}>{test(k) ? yes : no}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}
  <figcaption>Clique sur les conditions pour les rendre vraies ou fausses.</figcaption>
</figure>

<style>
  .cond {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
  }
  .tabs, .switches {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .tab, .switch {
    font: inherit;
    border: 2px solid var(--line-strong);
    background: var(--surface);
    color: var(--text);
    cursor: pointer;
  }
  .tab {
    padding: 0.4rem 1rem;
    border-radius: 999px;
    font-weight: 600;
  }
  .tab:hover, .switch:hover { border-color: var(--accent); }
  .tab[aria-pressed='true'] {
    border-color: var(--accent);
    background: var(--accent-soft);
  }
  .switch {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 0.5rem 0.8rem;
    border-radius: var(--radius-sm);
    border-color: var(--bad);
    background: var(--bad-soft);
    text-align: left;
  }
  .switch strong { color: var(--bad-text); }
  .switch.yes {
    border-color: var(--good);
    background: var(--good-soft);
  }
  .switch.yes strong { color: var(--good-text); }
  .result {
    margin: 0;
    font-weight: 700;
    color: var(--bad-text);
  }
  .result.ok { color: var(--good-text); }
  table {
    border-collapse: collapse;
    font-size: 0.95rem;
  }
  caption {
    text-align: left;
    font-weight: 600;
    margin-bottom: 0.25rem;
  }
  th, td {
    padding: 0.3rem 0.6rem;
    border-bottom: 1px solid var(--line);
    text-align: left;
  }
  td { color: var(--muted); }
  td.good { color: var(--good-text); }
  tr.current td {
    background: var(--accent-soft);
    font-weight: 600;
  }
  figcaption { font-size: 0.85rem; color: var(--muted); }
</style>
