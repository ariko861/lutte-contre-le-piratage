<script>
  // Schéma d'un réseau : des serveurs (rectangles) reliés entre eux, chacun avec ses
  // utilisateurs (ronds) disposés vers l'extérieur du dessin.
  //
  // servers : [{ x, y, label, users }] dans un repère de 320 × 240 ; links : [[i, j]].
  let { servers, links = [], label } = $props()

  const W = 320
  const H = 240
  const R = 48 // distance serveur → utilisateurs
  const SPREAD = 0.55 // écart entre deux utilisateurs, en radians

  function usersOf(s) {
    const alone = servers.length === 1
    const base = Math.atan2(s.y - H / 2, s.x - W / 2)
    return Array.from({ length: s.users }, (_, i) => {
      const a = alone ? (i * 2 * Math.PI) / s.users - Math.PI / 2 : base + (i - (s.users - 1) / 2) * SPREAD
      const r = alone ? 95 : R
      return { x: s.x + r * Math.cos(a), y: s.y + r * Math.sin(a) }
    })
  }
</script>

<svg viewBox="0 0 {W} {H}" role="img" aria-label={label}>
  {#each servers as s}
    {#each usersOf(s) as u}
      <line class="user-link" x1={s.x} y1={s.y} x2={u.x} y2={u.y} />
    {/each}
  {/each}
  {#each links as [i, j]}
    <line class="server-link" x1={servers[i].x} y1={servers[i].y} x2={servers[j].x} y2={servers[j].y} />
  {/each}
  {#each servers as s}
    {#each usersOf(s) as u}
      <circle class="user" cx={u.x} cy={u.y} r="7" />
    {/each}
    <rect class="server" x={s.x - 34} y={s.y - 13} width="68" height="26" rx="6" />
    <text x={s.x} y={s.y + 4}>{s.label}</text>
  {/each}
</svg>

<style>
  svg {
    display: block;
    width: 100%;
    height: auto;
  }
  .user-link {
    stroke: var(--line-strong);
    stroke-width: 1.5;
  }
  .server-link {
    stroke: var(--accent);
    stroke-width: 3;
  }
  .user { fill: var(--c-sub); }
  .server {
    fill: var(--accent-soft);
    stroke: var(--accent);
    stroke-width: 2;
  }
  text {
    fill: var(--text);
    font-size: 11px;
    font-weight: 700;
    text-anchor: middle;
  }
</style>
