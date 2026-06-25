import type { Metadata } from 'next'
import { Fraunces, DM_Sans } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['SOFT', 'WONK', 'opsz'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Alexander Bang — Fullstack-udvikler',
  description:
    'Personlig portefølje for Alexander Bang, nyuddannet datatekniker med speciale i programmering. Åben for fuldtidsstillinger inden for fullstack-udvikling.',
  keywords: ['fullstack', 'udvikler', 'React', 'Next.js', 'TypeScript', 'Alexander Bang'],
  authors: [{ name: 'Alexander Bang' }],
  openGraph: {
    type: 'website',
    locale: 'da_DK',
    url: 'https://alexanderbang.dk',
    siteName: 'Alexander Bang',
    title: 'Alexander Bang — Fullstack-udvikler',
    description:
      'Nyuddannet datatekniker med speciale i programmering. Søger min første stilling som fullstack-udvikler.',
    images: [
      {
        url: 'https://alexanderbang.dk/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Alexander Bang — Fullstack-udvikler',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alexander Bang — Fullstack-udvikler',
    description:
      'Nyuddannet datatekniker med speciale i programmering. Søger min første stilling som fullstack-udvikler.',
    images: ['https://alexanderbang.dk/og-image.jpg'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Alexander Bang',
  jobTitle: 'Fullstack-udvikler',
  url: 'https://alexanderbang.dk',
  email: 'alexanderbang22@gmail.com',
  sameAs: [
    'https://github.com/alexanderbang01',
    'https://linkedin.com/in/alexanderbang01',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="da" className={`${fraunces.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#F5F2EC] text-[#1C1B18] antialiased" suppressHydrationWarning>{children}</body>
    </html>
  )
}
