<script>
  // Les mêmes publications, triées de trois façons : c'est la règle de tri
  // qui décide de ce qu'on voit en premier.
  import { flip } from 'svelte/animate'

  const posts = [
    { who: 'Ta sœur', close: true, age: 480, reactions: 14, text: 'Le chat a encore dormi dans le panier à linge 😺' },
    { who: 'Le Journal de ta région', close: false, age: 45, reactions: 85, text: 'Travaux : la rue principale fermée trois semaines.' },
    { who: 'Page « Ras-le-bol citoyen »', close: false, age: 300, reactions: 6400, text: 'ILS SE MOQUENT DE NOUS !!! Partagez avant que ce soit supprimé 😡' },
    { who: 'Un collègue', close: true, age: 10, reactions: 3, text: 'Quelqu’un pour un covoiturage vers Liège demain ?' },
    { who: 'Ta commune', close: false, age: 120, reactions: 40, text: 'Nouveau parc : donne ton avis avant le 15 janvier.' },
    { who: 'Une chaîne de vidéos', close: false, age: 600, reactions: 3100, text: 'Clash en direct : le débat télévisé dérape (vidéo)' },
  ]

  const modes = [
    {
      id: 'recent',
      label: 'Du plus récent',
      sort: (a, b) => a.age - b.age,
      note: 'Tu vois tout, dans l’ordre. Mais quand tu suis beaucoup de monde, le fil devient vite trop long à lire.',
    },
    {
      id: 'react',
      label: 'Ce qui fait réagir',
      sort: (a, b) => b.reactions - a.reactions,
      note: 'Ce qui provoque des réactions remonte, souvent ce qui étonne, choque ou met en colère. Tu restes plus longtemps : la plateforme montre plus de publicités.',
    },
    {
      id: 'close',
      label: 'Tes proches d’abord',
      sort: (a, b) => b.close - a.close || a.age - b.age,
      note: 'Plus chaleureux. Mais la consultation de ta commune et l’info locale passent derrière.',
    },
  ]

  let mode = $state(modes[0])
  let sorted = $derived([...posts].sort(mode.sort))

  const ago = (m) => (m < 60 ? `il y a ${m} min` : `il y a ${Math.round(m / 60)} h`)
</script>

<div class="feed">
  <div class="modes" role="group" aria-label="Règle de tri du fil">
    {#each modes as m}
      <button class="btn" class:ghost={m !== mode} aria-pressed={m === mode} onclick={() => (mode = m)}>{m.label}</button>
    {/each}
  </div>

  <ol aria-live="polite">
    {#each sorted as p (p.who)}
      <li animate:flip={{ duration: 300 }}>
        <span class="who">{p.who}</span>
        <span class="meta">{ago(p.age)} · {p.reactions.toLocaleString('fr-BE')} réactions</span>
        <span class="text">{p.text}</span>
      </li>
    {/each}
  </ol>

  <p class="note">{mode.note}</p>
</div>

<style>
  .feed { display: grid; gap: 0.6rem; }
  .modes { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .modes .btn { padding: 0.4rem 0.8rem; font-size: 0.95rem; }
  ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.4rem;
  }
  li {
    display: grid;
    gap: 0.1rem;
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
  }
  .who { font-weight: 700; }
  .meta { font-size: 0.85rem; color: var(--muted); }
  .note {
    margin: 0;
    padding: 0.6rem 0.9rem;
    border-radius: var(--radius-sm);
    background: var(--accent-soft);
  }
</style>
