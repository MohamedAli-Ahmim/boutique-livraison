export function appliquerCodePromo (montant, code) {
  if (typeof montant !== 'number' || !Number.isFinite(montant) || montant < 0) {
    throw new Error('Montant invalide')
  }

  if (code === 'BIENVENUE10') {
    return Math.round(montant * 0.9 * 100) / 100
  }

  if (code === 'MOINS5') {
    return Math.max(0, montant - 5)
  }

  throw new Error('Code promo invalide')
}