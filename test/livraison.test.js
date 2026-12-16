import { describe, it, expect } from 'vitest'
import { calculerFrais } from '../src/livraison.js'

describe('calculerFrais', () => {
  it('facture 4,90 € sous 50 €', () => {
    expect(calculerFrais(30)).toBe(4.9)
  })

  it('offre la livraison à partir de 50 €', () => {
    expect(calculerFrais(50)).toBe(0)
    expect(calculerFrais(120)).toBe(0)
  })

  it('refuse un montant négatif', () => {
    expect(() => calculerFrais(-5)).toThrow('Montant du panier invalide')
  })
})
