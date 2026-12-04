import nextConfig from '../../../next.config'

describe('redirects', () => {
  it('permanently redirects www to the apex and keeps the path', async () => {
    expect(nextConfig.redirects).toBeTypeOf('function')
    const redirects = await nextConfig.redirects!()
    expect(redirects[0]).toEqual({
      destination: 'https://roadmapcol.com/:path*',
      has: [{ type: 'host', value: 'www.roadmapcol.com' }],
      permanent: true,
      source: '/:path*',
    })
  })

  it('still redirects the legacy open graph path on the apex', async () => {
    const redirects = await nextConfig.redirects!()
    expect(redirects[1]).toEqual({
      destination: '/opengraph-image.png',
      permanent: true,
      source: '/opengraph-image',
    })
  })
})
