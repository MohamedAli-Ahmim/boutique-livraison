import { describe, it, expect } from 'vitest'
import { calculerFacture } from '../src/facture.js'

// 2 articles à 20 € + 1 article à 15 € = 55 €
const articles = [
  { prix: 20, quantite: 2 },
  { prix: 15, quantite: 1 }
]

describe('calculerFacture', () => {
  it('sans option : livraison gratuite car le panier dépasse 50 €', () => {
    expect(calculerFacture(articles)).toEqual({
      sousTotal: 55,
      apresRemise: 55,
      frais: 0,
      total: 55
    })
  })

  it('avec MOINS5 : 50 € après remise, livraison toujours gratuite', () => {
    expect(calculerFacture(articles, { code: 'MOINS5' })).toEqual({
      sousTotal: 55,
      apresRemise: 50,
      frais: 0,
      total: 50
    })
  })

  it('avec BIENVENUE10 : 49,50 € après remise, donc livraison payante', () => {
    expect(calculerFacture(articles, { code: 'BIENVENUE10' })).toEqual({
      sousTotal: 55,
      apresRemise: 49.5,
      frais: 4.9,
      total: 54.4
    })
  })

  it('en express : 9,90 € de livraison quel que soit le montant', () => {
    expect(calculerFacture(articles, { express: true })).toEqual({
      sousTotal: 55,
      apresRemise: 55,
      frais: 9.9,
      total: 64.9
    })
  })

  it('panier vide : seuls les frais de livraison standard sont facturés', () => {
    expect(calculerFacture([])).toEqual({
      sousTotal: 0,
      apresRemise: 0,
      frais: 4.9,
      total: 4.9
    })
  })
})