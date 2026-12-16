import { calculerTotal } from './panier.js'
import { appliquerCodePromo } from './promo.js'
import { calculerFrais } from './livraison.js'

function arrondir (montant) {
  return Math.round(montant * 100) / 100
}

export function calculerFacture (articles, options = {}) {
  const { code, express = false } = options

  const sousTotal = calculerTotal(articles)
  const apresRemise = code ? appliquerCodePromo(sousTotal, code) : sousTotal
  const frais = calculerFrais(apresRemise, express)
  const total = apresRemise + frais

  return {
    sousTotal: arrondir(sousTotal),
    apresRemise: arrondir(apresRemise),
    frais: arrondir(frais),
    total: arrondir(total)
  }
}