import { Testimonials } from '@/components/testimonials'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'

const googleReviews = {
  userRatingCount: 34,
  reviews: [
    {
      author: 'Test Author',
      location: 'Test City',
      quote: 'Great tour experience!',
      rating: 5,
    },
    {
      author: 'Another Author',
      location: 'Another City',
      quote: 'Amazing adventure!',
      rating: 4,
    },
  ],
}

describe('Testimonials', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => googleReviews,
      })
    )
  })
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('renders the section heading and link before the request resolves', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
    render(<Testimonials />)
    expect(screen.getByText('What our travelers say')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Google Maps' })).toBeInTheDocument()
    expect(screen.queryByText(/happy travelers/i)).not.toBeInTheDocument()
    expect(document.querySelector('.animate-marquee')).not.toBeInTheDocument()
  })

  it('shows the fetched total as Google Maps reviews, not a traveler count', async () => {
    render(<Testimonials />)
    expect(screen.queryByText(/happy travelers/i)).not.toBeInTheDocument()
    expect(await screen.findByText('34 Google Maps reviews')).toBeInTheDocument()
  })

  it('renders all fetched testimonial quotes', async () => {
    render(<Testimonials />)
    expect((await screen.findAllByText(/Great tour experience!/))[0]).toBeInTheDocument()
    expect(screen.getAllByText(/Amazing adventure!/)[0]).toBeInTheDocument()
  })

  it('renders author names and locations', async () => {
    render(<Testimonials />)
    expect((await screen.findAllByText('Test Author'))[0]).toBeInTheDocument()
    expect(screen.getAllByText('Test City')[0]).toBeInTheDocument()
  })

  it('renders star ratings for each testimonial', async () => {
    render(<Testimonials />)
    expect((await screen.findAllByLabelText('5 out of 5 stars'))[0]).toBeInTheDocument()
    expect(screen.getAllByLabelText('4 out of 5 stars')[0]).toBeInTheDocument()
  })

  it('duplicates the track for a seamless loop and hides the copy from assistive tech', async () => {
    render(<Testimonials />)
    const quotes = await screen.findAllByText(/Great tour experience!/)
    expect(quotes.length).toBe(2)

    const duplicateCard = quotes[1].closest('[aria-hidden]')
    expect(duplicateCard).toHaveAttribute('aria-hidden', 'true')

    const originalCard = quotes[0].closest('div[class*="bg-card"]')
    expect(originalCard).not.toHaveAttribute('aria-hidden')
  })

  it('loads Google reviews, expands long text, pauses, and falls back from a broken avatar', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          googleMapsUri: 'https://maps.google.com/place',
          reviews: [
            {
              author: 'Long Traveler',
              avatarUrl: 'https://example.com/avatar.jpg',
              location: 'a month ago',
              quote: 'A '.repeat(120),
              rating: 5,
            },
          ],
          userRatingCount: 12,
        }),
      })
    )

    render(<Testimonials />)

    const readMore = await screen.findByRole('button', {
      name: 'Read full review',
    })
    const track = document.querySelector('.animate-marquee')
    expect(track).toBeInTheDocument()

    fireEvent.mouseEnter(track!)
    expect(track).toHaveStyle({ animationPlayState: 'paused' })
    fireEvent.click(readMore)
    expect(readMore).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Show less' })).toBeInTheDocument()

    fireEvent.error(document.querySelector('img')!)
    expect(screen.getAllByText('LT')[0]).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Show less' }))
    fireEvent.mouseLeave(track!)
    await waitFor(() =>
      expect(track).toHaveStyle({ animationPlayState: 'running' })
    )
  })

  it('shows the Maps link without placeholder reviews when the Google request fails', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false })
    vi.stubGlobal('fetch', fetchMock)

    render(<Testimonials />)

    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith('/api/google-reviews')
    )
    expect(screen.getByText('What our travelers say')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Google Maps' })).toBeInTheDocument()
    expect(screen.queryByText(/happy travelers/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Google Maps reviews/)).not.toBeInTheDocument()
    expect(document.querySelector('.animate-marquee')).not.toBeInTheDocument()
  })

  it('ignores a rejected Google request', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('network failure'))
    vi.stubGlobal('fetch', fetchMock)

    render(<Testimonials />)

    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith('/api/google-reviews')
    )
    expect(screen.getByText('What our travelers say')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Google Maps' })).toBeInTheDocument()
    expect(screen.queryByText(/happy travelers/i)).not.toBeInTheDocument()
    expect(document.querySelector('.animate-marquee')).not.toBeInTheDocument()
  })

  it('keeps an accurate review count when no review text is provided', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ userRatingCount: 34, reviews: [] }),
      })
    )
    render(<Testimonials />)
    expect(await screen.findByText('34 Google Maps reviews')).toBeInTheDocument()
    expect(document.querySelector('.animate-marquee')).not.toBeInTheDocument()
  })
})
