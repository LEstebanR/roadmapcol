import { metadata as rootMetadata } from '@/app/layout'
import { getPostBySlug } from '@/lib/blog'
import { TOURS } from '@/lib/data'

const BRAND = ' | Road Map Col'

function fullTitle(pageTitle: string) {
  return `%s${BRAND}`.replace('%s', pageTitle)
}

describe('high-impression SERP snippets', () => {
  it('sizes titles for the root layout template', () => {
    expect(rootMetadata.title).toMatchObject({ template: `%s${BRAND}` })
  })

  it('leads Hacienda Napoles with the query and a day-trip benefit', () => {
    const tour = TOURS.find((item) => item.href === '/tours/hacienda-napoles')!
    const title = tour.metaTitle!
    const description = tour.metaDescription!
    expect(title).toBe('Hacienda Napoles Day Trip from Medellín')
    expect(fullTitle(title).length).toBeLessThanOrEqual(60)
    expect(description.startsWith('Hacienda Napoles')).toBe(true)
    expect(description.length).toBeLessThanOrEqual(150)
    expect(tour.title).toBe('Hacienda Napoles')
  })

  it('leads Salto del Buey with the query and the canopy benefit', () => {
    const tour = TOURS.find((item) => item.href === '/tours/salto-del-buey')!
    const title = tour.metaTitle!
    const description = tour.metaDescription!
    expect(title).toBe('Salto del Buey Canopy & Waterfall')
    expect(fullTitle(title).length).toBeLessThanOrEqual(60)
    expect(description.startsWith('Salto del Buey')).toBe(true)
    expect(description.length).toBeLessThanOrEqual(150)
    expect(tour.title).toBe('Salto del Buey Waterfall & Canopy Tour')
    expect(tour.description).toContain('eight-hour day trip from Medellín')
    expect(tour.price).toBe(120)
  })

  it('leads the city comparison with Cartagena vs Medellín', () => {
    const post = getPostBySlug('medellin-vs-cartagena')!
    const title = post.metaTitle!
    const description = post.metaDescription!
    expect(title).toBe('Cartagena vs Medellín: Which to Visit First')
    expect(fullTitle(title).length).toBeLessThanOrEqual(60)
    expect(description.startsWith('Cartagena vs Medellín')).toBe(true)
    expect(description.length).toBeLessThanOrEqual(150)
    expect(post.title.startsWith('Medellín vs Cartagena')).toBe(true)
  })
})
