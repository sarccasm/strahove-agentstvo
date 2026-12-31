import { mockCatalog } from './data/mockCatalog'
import type { InsuranceProduct } from './types/insurance'

function renderCatalog (items: InsuranceProduct[]): void {
  const container = document.getElementById('catalog-list')
  if(!container) {
    return
  }

  container.replaceChildren()

  const fragment = document.createDocumentFragment()

  for (const item of items) {
    const card = document.createElement('article')
    card.className = 'card'

    const title = document.createElement('h3')
    title.textContent = item.title

    const summary = document.createElement('p')
    summary.textContent = item.summary

    card.append(title, summary)
    fragment.append(card)
  }

  container.append(fragment)
}

renderCatalog(mockCatalog)