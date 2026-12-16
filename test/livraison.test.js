import { describe, it, expect } from 'vitest'
import { calculerFrais } from '../src/livraison.js'
import { calculerFrais, calculerFraisRetrait } from '../src/livraison.js'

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


describe('livraison express', () => {
  it('facture 9,90 € en express, quel que soit le montant', () => {
    expect(calculerFrais(30, true)).toBe(9.9)
    expect(calculerFrais(80, true)).toBe(9.9)
  })
})



describe('retrait en magasin', () => {
  it('est gratuit', () => {
    expect(calculerFraisRetrait()).toBe(0)
  })
})