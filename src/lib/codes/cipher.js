// Décale chaque lettre majuscule de k rangs dans l'alphabet (k peut être négatif).
// Les autres caractères (espaces, ponctuation) ne bougent pas.
export function shift(text, k) {
  return text.replace(/[A-Z]/g, (c) => String.fromCharCode(((((c.charCodeAt(0) - 65 + k) % 26) + 26) % 26) + 65))
}

export const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
