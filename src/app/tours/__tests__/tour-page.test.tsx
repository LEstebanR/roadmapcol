import TourPage, {
  dynamicParams,
  generateMetadata,
  generateStaticParams,
} from '@/app/tours/[name]/page'
import { render, screen } from '@testing-library/react'
import { notFound } from 'next/navigation'

vi.mock('@/lib/data', () => ({
  TOURS: [
    {
      activities: [],
      description: 'Test description',
      duration: '8 hours',
      highlights: ['Highlight 1'],
      href: '/tours/test-tour',
      image: 'https://res.cloudinary.com/test/image.jpg',
      place: 'Test Place',
      price: 100,
      title: 'Test Tour',
    },
    {
      activities: [],
      description: 'Long description',
      duration: '15 hours',
      highlights: ['Highlight'],
      href: '/tours/seo-tour',
      image: 'https://res.cloudinary.com/test/seo.jpg',
      metaDescription: 'Short meta description',
      metaTitle: 'Short Meta Title',
      place: 'SEO Place',
      price: 120,
      title: 'SEO Tour',
    },
  ],
}))

vi.mock('@/app/tours/[name]/tour-client', () => ({
  default: ({ tour }: { tour: { title: string } }) => (
    <div data-testid="tour-client">{tour.title}</div>
  ),
}))

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND')
  }),
  useParams: () => ({}),
  usePathname: () => '/',
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}))

describe('TourPage', () => {
  it('renders TourClient for a valid tour', async () => {
    const element = await TourPage({
      params: Promise.resolve({ name: 'test-tour' }),
    })
    render(element)
    expect(screen.getByTestId('tour-client')).toBeInTheDocument()
    expect(screen.getByText('Test Tour')).toBeInTheDocument()
  })

  it('calls notFound for an unknown tour slug', async () => {
    await expect(
      TourPage({ params: Promise.resolve({ name: 'unknown' }) })
    ).rejects.toThrow('NEXT_NOT_FOUND')
    expect(notFound).toHaveBeenCalled()
  })
})

describe('generateMetadata', () => {
  it('returns metadata for a valid tour', async () => {
    const result = await generateMetadata({
      params: Promise.resolve({ name: 'test-tour' }),
    })
    expect(result.title).toBe('Test Tour')
    expect(result.description).toBe('Test description')
    expect(result.alternates?.canonical).toBe('/tours/test-tour')
    expect(result.twitter).toMatchObject({ card: 'summary_large_image' })
    expect(result.openGraph?.images).toBeDefined()
  })

  it('uses metaTitle and metaDescription when the tour defines them', async () => {
    const result = await generateMetadata({
      params: Promise.resolve({ name: 'seo-tour' }),
    })
    expect(result.title).toBe('Short Meta Title')
    expect(result.description).toBe('Short meta description')
    expect(result.openGraph).toMatchObject({
      description: 'Short meta description',
      title: 'Short Meta Title',
    })
    expect(result.twitter).toMatchObject({
      description: 'Short meta description',
      title: 'Short Meta Title',
    })
  })

  it('returns empty object for an unknown tour', async () => {
    const result = await generateMetadata({
      params: Promise.resolve({ name: 'unknown' }),
    })
    expect(result).toEqual({})
  })
})

describe('generateStaticParams', () => {
  it('returns a name param for every tour', () => {
    expect(generateStaticParams()).toEqual([
      { name: 'test-tour' },
      { name: 'seo-tour' },
    ])
  })
})

describe('dynamicParams', () => {
  it('is false so unknown slugs 404 at the edge', () => {
    expect(dynamicParams).toBe(false)
  })
})
