<script>
  // Une petite table de clients (inventés) et quelques questions à lui poser :
  // les lignes choisies s'allument, la requête SQL correspondante s'affiche.
  import Code from '../code/Code.svelte'

  const clients = [
    { prenom: 'Léa', ville: 'Namur', naissance: 1998, newsletter: 'oui', email: 'lea.d@exemple.be' },
    { prenom: 'Marc', ville: 'Liège', naissance: 1961, newsletter: 'non', email: 'marc.v@exemple.be' },
    { prenom: 'Fatima', ville: 'Namur', naissance: 1975, newsletter: 'oui', email: 'fatima.b@exemple.be' },
    { prenom: 'Jean', ville: 'Arlon', naissance: 1949, newsletter: 'oui', email: 'jean.m@exemple.be' },
    { prenom: 'Sofia', ville: 'Bruxelles', naissance: 2003, newsletter: 'non', email: 'sofia.r@exemple.be' },
    { prenom: 'Luc', ville: 'Namur', naissance: 1958, newsletter: 'non', email: 'luc.p@exemple.be' },
  ]
  const columns = ['prenom', 'ville', 'naissance', 'newsletter', 'email']
  const heads = { prenom: 'prénom', ville: 'ville', naissance: 'naissance', newsletter: 'newsletter', email: 'e-mail' }

  const queries = [
    { label: 'Tout le monde', sql: 'SELECT * FROM clients', keep: () => true },
    { label: 'Les clients de Namur', sql: "SELECT * FROM clients\nWHERE ville = 'Namur'", keep: (c) => c.ville === 'Namur' },
    { label: 'Nés avant 1970', sql: 'SELECT * FROM clients\nWHERE naissance < 1970', keep: (c) => c.naissance < 1970 },
    {
      label: 'À qui envoyer la newsletter ?',
      sql: "SELECT prenom, email FROM clients\nWHERE newsletter = 'oui'",
      keep: (c) => c.newsletter === 'oui',
      cols: ['prenom', 'email'],
    },
  ]

  let q = $state(queries[0])
  let count = $derived(clients.filter(q.keep).length)
  const shown = (col) => !q.cols || q.cols.includes(col)
</script>

<div class="table-demo">
  <div class="queries" role="group" aria-label="Question à poser à la base">
    {#each queries as item}
      <button class="btn" class:ghost={q !== item} aria-pressed={q === item} onclick={() => (q = item)}>{item.label}</button>
    {/each}
  </div>

  <Code code={q.sql} />

  <div class="scroll">
    <table>
      <caption>Table « clients »</caption>
      <thead>
        <tr>{#each columns as col}<th scope="col" class:on={shown(col)}>{heads[col]}</th>{/each}</tr>
      </thead>
      <tbody>
        {#each clients as c}
          <tr class:on={q.keep(c)}>
            {#each columns as col}<td class:on={shown(col)}>{c[col]}</td>{/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
  <p class="result" aria-live="polite">Réponse de la base : <strong>{count} ligne{count > 1 ? 's' : ''}</strong>.</p>
</div>

<style>
  .table-demo { display: grid; gap: 0.6rem; }
  .queries { display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .queries .btn { padding: 0.35rem 0.7rem; font-size: 0.9rem; }
  .scroll { overflow-x: auto; }
  table {
    border-collapse: collapse;
    width: 100%;
    font-size: 0.9rem;
  }
  caption {
    text-align: left;
    font-weight: 700;
    padding-bottom: 0.3rem;
  }
  th, td {
    padding: 0.3rem 0.5rem;
    border: 1px solid var(--line);
    text-align: left;
    white-space: nowrap;
    opacity: 0.35;
  }
  th { background: var(--bg); }
  th.on { opacity: 1; }
  tr.on td.on {
    opacity: 1;
    background: var(--accent-soft);
  }
  .result { margin: 0; }
</style>
