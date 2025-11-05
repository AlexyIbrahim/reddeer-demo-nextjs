import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free Online Tools - Invoice, Password, QR Code, Color Palette & More | RedDeer',
  description: 'Free professional web tools: Invoice Generator, Password Generator, QR Code Generator, JSON Formatter, Color Palette Generator, Gradient Generator, Image Compressor, Device Mockup Generator, and Website Speed Checker. All tools work in your browser with complete privacy.',
  keywords: [
    'free online tools',
    'web tools',
    'invoice generator',
    'password generator',
    'QR code generator',
    'JSON formatter',
    'color palette generator',
    'gradient generator',
    'image compressor',
    'device mockup generator',
    'website speed checker',
    'meta tags generator',
    'open graph preview',
    'UTM link builder',
    'sitemap generator',
    'robots txt generator',
    'privacy policy generator',
    'email signature generator',
    'cron expression builder',
    'JWT decoder',
    'hash generator',
    'UUID generator',
    'lorem ipsum generator',
    'CSV to JSON converter',
    'word counter',
    'box shadow generator',
    'glassmorphism generator',
    'neumorphism generator',
    'SVG wave generator',
    'ROI calculator',
    'countdown timer generator',
    'timezone converter',
    'online utilities',
    'developer tools',
    'design tools',
    'business tools',
    'marketing tools',
  ].join(', '),
  openGraph: {
    title: 'Free Online Tools - Invoice, Password, QR Code & More',
    description: 'Professional free tools for business, design, and development. Invoice generator, password generator, QR codes, JSON formatter, color palettes, and more.',
    type: 'website',
    locale: 'en_US',
    url: 'https://reddeer.ai/tools',
    siteName: 'RedDeer',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Online Tools by RedDeer',
    description: 'Professional free tools: Invoice Generator, Password Generator, QR Codes, JSON Formatter, Color Palettes & more.',
  },
  alternates: {
    canonical: 'https://reddeer.ai/tools',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

