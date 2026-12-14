// Thèmes proposés aux visiteurs. Le thème par défaut est celui de `defaultTheme` ;
// le choix d'un visiteur est gardé dans son navigateur.
// Un lien peut imposer un thème : `?theme=henallux`. Il passe avant le choix gardé,
// sans le remplacer.
// Un thème `hidden` n'est pas proposé dans le menu : seul un lien l'impose.
// Les couleurs et formes de chaque thème sont dans `src/app.css` (`[data-theme="…"]`).
export const themes = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'ecole', label: 'École' },
  { id: 'henallux', label: 'Hénallux', hidden: true },
]

export const defaultTheme = 'ecole'

const key = 'lcp.theme'

const known = (t) => themes.some((x) => x.id === t)

export function savedTheme() {
  const fromUrl = new URLSearchParams(location.search).get('theme')
  if (known(fromUrl)) return fromUrl
  const t = localStorage.getItem(key)
  return known(t) ? t : defaultTheme
}

export function applyTheme(id, save = false) {
  document.documentElement.dataset.theme = id
  if (save) {
    localStorage.setItem(key, id)
    // Le choix du visiteur remplace celui du lien, même après rechargement.
    const url = new URL(location.href)
    url.searchParams.delete('theme')
    history.replaceState(null, '', url)
  }
}
