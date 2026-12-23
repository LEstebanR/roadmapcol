import { Button } from '@/components/ui/button'
import { CONTACT } from '@/lib/contact'
import { images } from '@/lib/images'
import Image from 'next/image'
import Link from 'next/link'

interface TourOverviewProps {
  basePrice: number
  tourTitle: string
}

export function TourOverview({ basePrice, tourTitle }: TourOverviewProps) {
  const message = [
    `Hello, I would like to check availability for: ${tourTitle.replace(/\s+/g, ' ')}`,
    'Date: ',
    'Number of travelers: ',
  ].join('\n')
  // wa.me expects the number in international format, digits only
  const phone = CONTACT.phone.replace(/\D/g, '')

  return (
    <div className="flex flex-col gap-4">
      <p className="text-lg font-bold">
        ${basePrice.toLocaleString()} / person
      </p>
      <Button
        size="lg"
        className="w-full bg-green-700 text-white hover:bg-green-800"
        asChild
      >
        <Link
          href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image src={images.whatsapp} alt="" width={20} height={20} />
          Check availability on WhatsApp
        </Link>
      </Button>
    </div>
  )
}
