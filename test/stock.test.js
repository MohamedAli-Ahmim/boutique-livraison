import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

const stock = { 'TSHIRT-01': 5, 'MUG-02': 0 }

describe('verifierStock', () => {
  it('renvoie true si la quantité demandée est disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 2)).toBe(true)
  })

  it('renvoie true si on demande exactement la quantité disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })

  it('renvoie false si la quantité demandée dépasse le stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 6)).toBe(false)
  })

  it('renvoie false pour un produit en rupture', () => {
    expect(verifierStock(stock, 'MUG-02', 1)).toBe(false)
  })

  it('lève une erreur pour une référence absente', () => {
    expect(() => verifierStock(stock, 'CASQUETTE-03', 1))
      .toThrow('Produit inconnu')
  })

  it('lève une erreur pour une quantité nulle', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 0))
      .toThrow('Quantité invalide')
  })

  it('lève une erreur pour une quantité négative', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', -2))
      .toThrow('Quantité invalide')
  })

  it('lève une erreur pour une quantité décimale', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 1.5))
      .toThrow('Quantité invalide')
  })
})