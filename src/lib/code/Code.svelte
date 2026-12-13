<script>
  // Bloc de code ; les lignes dont l'indice est dans `active` sont surlignées
  // (ce sont celles que le programme est en train d'exécuter).
  let { code, active = [] } = $props()
  let lines = $derived(code.split('\n'))
</script>

<pre class="code"><code>{#each lines as line, i}<span class="line" class:on={active.includes(i)}>{line || ' '}</span>{/each}</code></pre>

<style>
  code {
    display: inline-block;
    min-width: 100%;
  }
  .line {
    display: block;
    margin: 0 -0.5rem;
    padding: 0 0.5rem;
    border-radius: 4px;
  }
  .on {
    background: var(--accent-soft);
    box-shadow: inset 3px 0 0 var(--accent);
  }
</style>
