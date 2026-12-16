import { describe, it, expect } from 'vitest'
import { calculerTotal } from '../src/panier.js'

describe('calculerTotal', () => {
  it('additionne prix × quantité de chaque article', () => {
    const articles = [
      { prix: 10, quantite: 2 },
      { prix: 5, quantite: 1 }
    ]
    expect(calculerTotal(articles)).toBe(25)
  })

  it('renvoie 0 pour un panier vide', () => {
    expect(calculerTotal([])).toBe(0)
  })
})