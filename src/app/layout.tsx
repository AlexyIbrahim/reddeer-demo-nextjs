import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'RedDeer - Software & Technology Company | Mobile Apps, Web Development, UI/UX Design',
  description: 'RedDeer is a leading software and technology company specializing in mobile app development (iOS Swift, Android Kotlin, Flutter), web development (React, Next.js), backend solutions (Node.js, Python), desktop applications, and UI/UX design services. Expert developers and designers creating innovative digital solutions. Contact: admin@reddeer.ai | +357 99 426963',
  keywords: [
    'software development company',
    'mobile app development',
    'iOS development',
    'Android development',
    'Swift developer',
    'Kotlin developer',
    'Flutter development',
    'React Native',
    'web development',
    'React development',
    'React.js',
    'Next.js',
    'frontend development',
    'backend development',
    'Node.js',
    'Python',
    'API development',
    'REST API',
    'GraphQL',
    'desktop application development',
    'cross-platform development',
    'software consulting',
    'technology company',
    'custom software solutions',
    'UI/UX design',
    'user interface design',
    'user experience design',
    'app design',
    'website design',
    'mobile app design',
    'logo design',
    'branding design',
    'graphic design',
    'product design',
    'design services',
    'cloud solutions',
    'DevOps',
    'agile development',
    'software engineering',
    'RedDeer',
    'reddeer.ai',
  ].join(', '),
  authors: [{ name: 'RedDeer', url: 'https://reddeer.ai' }],
  creator: 'RedDeer',
  publisher: 'RedDeer',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'RedDeer - Software & Technology Company',
    description: 'Leading software and technology company specializing in mobile app development (Swift, Kotlin, Flutter), web development (React, Next.js), and backend solutions.',
    type: 'website',
    locale: 'en_US',
    url: 'https://reddeer.ai',
    siteName: 'RedDeer',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'RedDeer Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RedDeer - Software & Technology Company',
    description: 'Expert mobile app, web, and backend development. Swift, Kotlin, Flutter, React, Next.js & more.',
    images: ['/logo.png'],
  },
  alternates: {
    canonical: 'https://reddeer.ai',
  },
  category: 'technology',
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'RedDeer',
    alternateName: 'RedDeer Technology',
    url: 'https://reddeer.ai',
    logo: 'https://reddeer.ai/logo.png',
    description: 'Leading software and technology company specializing in mobile app development, web development, and backend solutions',
    email: 'admin@reddeer.ai',
    telephone: '+357 99 426963',
    foundingDate: '2024',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'LB',
    },
    sameAs: [
      'https://reddeer.ai',
    ],
    serviceType: [
      'Software Development',
      'Mobile App Development',
      'Web Development',
      'Backend Development',
      'Technology Consulting',
    ],
    knowsAbout: [
          'Mobile App Development',
          'iOS Development',
          'Android Development',
          'Swift',
          'Kotlin',
          'Flutter',
          'React Native',
          'Web Development',
          'React',
          'Next.js',
          'TypeScript',
          'JavaScript',
          'Backend Development',
          'Node.js',
          'Python',
          'API Development',
          'REST API',
          'GraphQL',
          'Desktop Application Development',
          'Cross-Platform Development',
          'UI/UX Design',
          'User Interface Design',
          'User Experience Design',
          'Mobile App Design',
          'Website Design',
          'Logo Design',
          'Branding Design',
          'Graphic Design',
          'Product Design',
          'Visual Design',
          'Cloud Solutions',
          'DevOps',
          'Agile Methodologies',
          'Software Architecture',
          'Database Design',
        ],
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: '33.8886',
        longitude: '35.4955',
      },
      geoRadius: '10000000',
    },
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className={inter.className}>
        <Script
          id="theme-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'reddeer_dark' : 'reddeer';
                document.documentElement.setAttribute('data-theme', theme);
                
                window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                  document.documentElement.setAttribute('data-theme', e.matches ? 'reddeer_dark' : 'reddeer');
                });
              })();
            `,
          }}
        />
        {children}
      </body>
    </html>
  )
}
