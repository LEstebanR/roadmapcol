import sitemap from '@/app/sitemap'

vi.mock('@/lib/data', () => ({
  TOURS: [
    { href: '/tours/tour-1', title: 'Tour 1' },
    { href: '/tours/tour-2', title: 'Tour 2' },
    { href: '/tours/tour-1', title: 'Tour 1 duplicate' },
  ],
}))

vi.mock('@/lib/blog', () => ({
  getAllPosts: () => [
    { date: '2026-01-01', slug: 'post-a' },
    { date: '2026-01-02', slug: 'post-b', updated: '2026-02-20' },
  ],
}))

describe('sitemap', () => {
  it('uses the update date of a post, or else its publication date', () => {
    const lastModified = (slug: string) =>
      sitemap().find((r) => r.url === `https://roadmapcol.com/blog/${slug}`)
        ?.lastModified
    expect(lastModified('post-a')).toBe('2026-01-01')
    expect(lastModified('post-b')).toBe('2026-02-20')
  })

  it('includes all static routes', () => {
    const urls = sitemap().map((r) => r.url)
    expect(urls).toContain('https://roadmapcol.com')
    expect(urls).toContain('https://roadmapcol.com/tours')
    expect(urls).toContain('https://roadmapcol.com/personalize')
  })

  it('includes unique tour routes', () => {
    const urls = sitemap().map((r) => r.url)
    expect(urls).toContain('https://roadmapcol.com/tours/tour-1')
    expect(urls).toContain('https://roadmapcol.com/tours/tour-2')
    const duplicates = urls.filter(
      (u) => u === 'https://roadmapcol.com/tours/tour-1'
    )
    expect(duplicates).toHaveLength(1)
  })
})
