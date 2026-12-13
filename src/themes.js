// Thèmes proposés aux visiteurs. Le thème par défaut est celui de `defaultTheme` ;
// le choix d'un visiteur est gardé dans son navigateur.
// Les couleurs et formes de chaque thème sont dans `src/app.css` (`[data-theme="…"]`).
export const themes = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'ecole', label: 'École' },
]

export const defaultTheme = 'ecole'

const key = 'lcp.theme'

export function savedTheme() {
  const t = localStorage.getItem(key)
  return themes.some((x) => x.id === t) ? t : defaultTheme
}

export function applyTheme(id, save = false) {
  document.documentElement.dataset.theme = id
  if (save) localStorage.setItem(key, id)
}
