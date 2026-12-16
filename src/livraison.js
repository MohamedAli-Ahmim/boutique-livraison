export const SEUIL_GRATUIT = 50
export const FRAIS_STANDARD = 4.9

export function calculerFrais (montantPanier) {
  if (typeof montantPanier !== 'number' || montantPanier < 0) {
    throw new Error('Montant du panier invalide')
  }
  if (montantPanier >= SEUIL_GRATUIT) {
    return 0
  }
  return FRAIS_STANDARD
}
