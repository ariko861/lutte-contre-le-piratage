// Le vrai code source du site, lu au moment de la construction (`?raw`) :
// les extraits montrés dans la leçon et le quiz suivent donc le code réel.
import appSource from '../../App.svelte?raw'
import quizSource from '../Quiz.svelte?raw'
import lessonSource from './Lesson.svelte?raw'

// Lignes de `source`, de celle qui contient `start` à la première (elle comprise) qui contient `end`,
// sans l'indentation commune.
function excerpt(source, start, end) {
  const lines = source.split('\n')
  const a = lines.findIndex((l) => l.includes(start))
  const b = lines.findIndex((l, i) => i >= a && l.includes(end))
  if (a < 0 || b < 0) {
    console.error(`Extrait introuvable : ${start}`)
    return '(extrait introuvable)'
  }
  const part = lines.slice(a, b + 1)
  const indent = Math.min(...part.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length))
  return part.map((l) => l.slice(indent)).join('\n')
}

// Le message affiché à la fin d'un quiz
export const messageCode = excerpt(appSource, 'function message(r)', '  }')

// Les règles du score
export const scoreCode = excerpt(quizSource, '// 100 points par bonne réponse', 'const STREAK_MAX')

// La ligne qui garde le meilleur score
export const saveCode = excerpt(appSource, 'localStorage.setItem(bestKey', 'localStorage.setItem(bestKey')

// L'étape « miroir » de la leçon : le code qui écrit cet écran
export const mirrorCode = excerpt(lessonSource, '{#snippet mirror()}', '{/snippet}')
