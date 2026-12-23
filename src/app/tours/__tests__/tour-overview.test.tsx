import TourClient, { type Tour } from '@/app/tours/[name]/tour-client'
import { TOURS } from '@/lib/data'
import { render, screen } from '@testing-library/react'

vi.mock('@/components/ui/tour-media-carousel', () => ({
  TourMediaCarousel: () => <div data-testid="tour-media-carousel" />,
}))

const EXTRAS = 'Optional, at extra cost:'
const tours = TOURS as Tour[]

describe('Tour overview', () => {
  it.each(tours)('offers the availability CTA on $href', (tour) => {
    render(<TourClient tour={tour} />)
    const link = screen.getByRole('link', {
      name: 'Check availability on WhatsApp',
    })
    const url = new URL(link.getAttribute('href')!)
    const title = tour.title.replace(/\s+/g, ' ')
    expect(url.origin + url.pathname).toBe('https://wa.me/573127064293')
    expect(url.searchParams.get('text')).toBe(
      `Hello, I would like to check availability for: ${title}\nDate: \nNumber of travelers: `
    )
  })

  it.each(tours)('lists only the paid extras of $href', (tour) => {
    render(<TourClient tour={tour} />)
    expect(screen.queryAllByText(EXTRAS)).toHaveLength(
      tour.activities.length > 0 ? 1 : 0
    )
    tour.activities.forEach(({ price, title }) => {
      expect(screen.getByText(`${title} (+$${price})`)).toBeInTheDocument()
    })
  })

  it('omits the amount of an extra without a price', () => {
    const activity = { description: 'Any', image: '/a.jpg', title: 'Extra' }
    render(<TourClient tour={{ ...tours[0], activities: [activity] }} />)
    expect(screen.getByText(EXTRAS).nextElementSibling).toHaveTextContent(
      /^Extra$/
    )
  })
})
