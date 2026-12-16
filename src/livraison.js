export const SEUIL_GRATUIT = 50
export const FRAIS_STANDARD = 4.9
export const FRAIS_EXPRESS = 9.9

export function calculerFrais (montantPanier, express = false) {
  if (typeof montantPanier !== 'number' || montantPanier < 0) {
    throw new Error('Montant du panier invalide')
  }
  if (express) {
    return FRAIS_EXPRESS
  }
  if (montantPanier >= SEUIL_GRATUIT) {
    return 0
  }
  return FRAIS_STANDARD
}


export function calculerFraisRetrait () {
  return 0
}