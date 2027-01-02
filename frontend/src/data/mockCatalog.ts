import type { InsuranceProduct } from '../types/insurance'

export const mockCatalog: InsuranceProduct[] = [
  {
    id: 'auto',
    title: 'Автострахування',
    summary: 'Обов’язкове та добровільне страхування для водіїв.',
  },
  {
    id: 'health',
    title: 'Медичне страхування',
    summary: 'Поліси для покриття витрат на лікування та консультації.',
  },
  {
    id: 'property',
    title: 'Страхування майна',
    summary: 'Захист житла та майна від непередбачуваних ситуацій.',
  },
]