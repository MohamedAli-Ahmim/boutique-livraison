export function calculerTotal (articles) {
  return articles.reduce((total, article) => total + article.prix * article.quantite, 0)
}