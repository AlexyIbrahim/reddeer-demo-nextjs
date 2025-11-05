import Breakout from '@/components/games/Breakout'
import BubblePop from '@/components/games/BubblePop'
import ColorMatch from '@/components/games/ColorMatch'
import Game2048 from '@/components/games/Game2048'
import MemoryMatch from '@/components/games/MemoryMatch'
import NonogramGame from '@/components/games/NonogramGame'
import ReactionTest from '@/components/games/ReactionTest'
import SnakeGame from '@/components/games/SnakeGame'
import TypingSpeedTest from '@/components/games/TypingSpeedTest'
import WordleGame from '@/components/games/WordleGame'
import AspectRatioCalculator from '@/components/tools/AspectRatioCalculator'
import BacklinkChecker from '@/components/tools/BacklinkChecker'
import BoxShadowGenerator from '@/components/tools/BoxShadowGenerator'
import BrokenLinkChecker from '@/components/tools/BrokenLinkChecker'
import ColorPaletteGenerator from '@/components/tools/ColorPaletteGenerator'
import CountdownTimerGenerator from '@/components/tools/CountdownTimerGenerator'
import CronBuilder from '@/components/tools/CronBuilder'
import CSVToJSONConverter from '@/components/tools/CSVToJSONConverter'
import DeviceMockupGenerator from '@/components/tools/DeviceMockupGenerator'
import EmailSignatureGenerator from '@/components/tools/EmailSignatureGenerator'
import FaviconGenerator from '@/components/tools/FaviconGenerator'
import GlassmorphismGenerator from '@/components/tools/GlassmorphismGenerator'
import GradientGenerator from '@/components/tools/GradientGenerator'
import HashGenerator from '@/components/tools/HashGenerator'
import ImageCompressor from '@/components/tools/ImageCompressor'
import ImageCropper from '@/components/tools/ImageCropper'
import ImageFormatConverter from '@/components/tools/ImageFormatConverter'
import ImageResizer from '@/components/tools/ImageResizer'
import InvoiceGenerator from '@/components/tools/InvoiceGenerator'
import JSONFormatter from '@/components/tools/JSONFormatter'
import JWTDecoder from '@/components/tools/JWTDecoder'
import KeywordDensityAnalyzer from '@/components/tools/KeywordDensityAnalyzer'
import LoanCalculator from '@/components/tools/LoanCalculator'
import LoremIpsumGenerator from '@/components/tools/LoremIpsumGenerator'
import MetaTagsGenerator from '@/components/tools/MetaTagsGenerator'
import NeumorphismGenerator from '@/components/tools/NeumorphismGenerator'
import OpenGraphPreview from '@/components/tools/OpenGraphPreview'
import PasswordGenerator from '@/components/tools/PasswordGenerator'
import PlaceholderImageGenerator from '@/components/tools/PlaceholderImageGenerator'
import PrivacyPolicyGenerator from '@/components/tools/PrivacyPolicyGenerator'
import QRCodeGenerator from '@/components/tools/QRCodeGenerator'
import ReceiptGenerator from '@/components/tools/ReceiptGenerator'
import RedirectChecker from '@/components/tools/RedirectChecker'
import RobotsTxtGenerator from '@/components/tools/RobotsTxtGenerator'
import ROICalculator from '@/components/tools/ROICalculator'
import SitemapGenerator from '@/components/tools/SitemapGenerator'
import SVGWaveGenerator from '@/components/tools/SVGWaveGenerator'
import TimeZoneConverter from '@/components/tools/TimeZoneConverter'
import TipCalculator from '@/components/tools/TipCalculator'
import UnitConverter from '@/components/tools/UnitConverter'
import UTMLinkBuilder from '@/components/tools/UTMLinkBuilder'
import UUIDGenerator from '@/components/tools/UUIDGenerator'
import WatermarkGenerator from '@/components/tools/WatermarkGenerator'
import WebsiteSpeedChecker from '@/components/tools/WebsiteSpeedChecker'
import WordCounter from '@/components/tools/WordCounter'
import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export function generateStaticParams() {
  return [
    { 'tool-id': 'invoice-generator' },
    { 'tool-id': 'color-palette' },
    { 'tool-id': 'gradient-generator' },
    { 'tool-id': 'image-compressor' },
    { 'tool-id': 'device-mockup' },
    { 'tool-id': 'json-formatter' },
    { 'tool-id': 'qr-code' },
    { 'tool-id': 'speed-checker' },
    { 'tool-id': 'password-generator' },
    { 'tool-id': 'meta-tags' },
    { 'tool-id': 'open-graph' },
    { 'tool-id': 'utm-builder' },
    { 'tool-id': 'sitemap-generator' },
    { 'tool-id': 'robots-txt' },
    { 'tool-id': 'privacy-policy' },
    { 'tool-id': 'email-signature' },
    { 'tool-id': 'cron-builder' },
    { 'tool-id': 'jwt-decoder' },
    { 'tool-id': 'hash-generator' },
    { 'tool-id': 'uuid-generator' },
    { 'tool-id': 'lorem-ipsum' },
    { 'tool-id': 'csv-to-json' },
    { 'tool-id': 'word-counter' },
    { 'tool-id': 'box-shadow' },
    { 'tool-id': 'glassmorphism' },
    { 'tool-id': 'neumorphism' },
    { 'tool-id': 'svg-wave' },
    { 'tool-id': 'roi-calculator' },
    { 'tool-id': 'countdown-timer' },
    { 'tool-id': 'timezone-converter' },
    { 'tool-id': 'backlink-checker' },
    { 'tool-id': 'keyword-density' },
    { 'tool-id': 'redirect-checker' },
    { 'tool-id': 'broken-link-checker' },
    { 'tool-id': 'favicon-generator' },
    { 'tool-id': 'aspect-ratio' },
    { 'tool-id': 'tip-calculator' },
    { 'tool-id': 'loan-calculator' },
    { 'tool-id': 'receipt-generator' },
    { 'tool-id': 'image-resizer' },
    { 'tool-id': 'image-cropper' },
    { 'tool-id': 'image-format-converter' },
    { 'tool-id': 'placeholder-image' },
    { 'tool-id': 'watermark-generator' },
    { 'tool-id': 'unit-converter' },
    { 'tool-id': '2048-game' },
    { 'tool-id': 'wordle-game' },
    { 'tool-id': 'memory-match' },
    { 'tool-id': 'nonogram-game' },
    { 'tool-id': 'snake-game' },
    { 'tool-id': 'color-match' },
    { 'tool-id': 'reaction-test' },
    { 'tool-id': 'typing-speed' },
    { 'tool-id': 'bubble-pop' },
    { 'tool-id': 'breakout-game' }
  ]
}

const toolsMetadata: Record<string, { name: string; description: string; keywords: string[] }> = {
  'invoice-generator': {
    name: 'Invoice Generator',
    description: 'Create professional invoices with automatic calculations and PDF export',
    keywords: ['invoice generator', 'invoice maker', 'PDF invoice', 'invoice template', 'free invoice', 'business invoice', 'invoice creator']
  },
  'color-palette': {
    name: 'Color Palette Generator',
    description: 'Generate beautiful color palettes for your design projects',
    keywords: ['color palette', 'color scheme', 'color generator', 'palette generator', 'color picker', 'hex colors', 'design colors']
  },
  'gradient-generator': {
    name: 'Gradient Generator',
    description: 'Create stunning CSS gradients with live preview and code export',
    keywords: ['gradient generator', 'CSS gradient', 'gradient maker', 'linear gradient', 'radial gradient', 'color gradient', 'gradient tool']
  },
  'image-compressor': {
    name: 'Image Compressor',
    description: 'Compress images without losing quality',
    keywords: ['image compressor', 'compress image', 'reduce image size', 'optimize image', 'image optimizer', 'photo compressor', 'JPEG compressor', 'PNG compressor']
  },
  'device-mockup': {
    name: 'Device Mockup Generator',
    description: 'Display your designs in realistic device frames',
    keywords: ['device mockup', 'iPhone mockup', 'MacBook mockup', 'iPad mockup', 'Android mockup', 'screenshot mockup', 'app mockup', 'mockup generator']
  },
  'json-formatter': {
    name: 'JSON Formatter',
    description: 'Format, validate, and beautify JSON data',
    keywords: ['JSON formatter', 'JSON validator', 'JSON beautifier', 'format JSON', 'JSON pretty print', 'JSON minify', 'JSON tool']
  },
  'qr-code': {
    name: 'QR Code Generator',
    description: 'Generate QR codes for URLs, text, or contact information',
    keywords: ['QR code generator', 'QR code maker', 'create QR code', 'free QR code', 'QR code online', 'generate QR', 'QR generator']
  },
  'speed-checker': {
    name: 'Website Speed Checker',
    description: 'Test your website performance',
    keywords: ['website speed test', 'page speed', 'website performance', 'speed checker', 'site speed', 'performance test', 'load time']
  },
  'password-generator': {
    name: 'Password Generator',
    description: 'Generate secure passwords with custom options',
    keywords: ['password generator', 'random password', 'secure password', 'strong password', 'password maker', 'generate password', 'password creator']
  },
  'meta-tags': {
    name: 'Meta Tags Generator',
    description: 'Generate HTML meta tags for SEO and social media',
    keywords: ['meta tags', 'SEO tags', 'HTML meta', 'open graph', 'twitter cards', 'meta generator', 'SEO tool']
  },
  'open-graph': {
    name: 'Open Graph Preview',
    description: 'Preview how your links appear on social media',
    keywords: ['open graph', 'social media preview', 'link preview', 'OG tags', 'Facebook preview', 'Twitter preview', 'social preview']
  },
  'utm-builder': {
    name: 'UTM Link Builder',
    description: 'Create campaign tracking URLs with UTM parameters',
    keywords: ['UTM builder', 'UTM generator', 'campaign tracking', 'Google Analytics', 'tracking links', 'UTM parameters', 'campaign URL']
  },
  'sitemap-generator': {
    name: 'Sitemap Generator',
    description: 'Create XML sitemaps for better SEO',
    keywords: ['sitemap generator', 'XML sitemap', 'sitemap creator', 'SEO sitemap', 'generate sitemap', 'sitemap tool']
  },
  'robots-txt': {
    name: 'Robots.txt Generator',
    description: 'Create robots.txt files to control web crawlers',
    keywords: ['robots.txt', 'robots generator', 'web crawler', 'SEO robots', 'robots file', 'crawler control']
  },
  'privacy-policy': {
    name: 'Privacy Policy Generator',
    description: 'Generate privacy policy templates for your website',
    keywords: ['privacy policy', 'privacy generator', 'GDPR policy', 'privacy template', 'policy maker', 'legal document']
  },
  'email-signature': {
    name: 'Email Signature Generator',
    description: 'Create professional HTML email signatures',
    keywords: ['email signature', 'signature generator', 'HTML signature', 'email template', 'professional signature', 'Gmail signature']
  },
  'cron-builder': {
    name: 'Cron Expression Builder',
    description: 'Build and understand cron job schedules visually',
    keywords: ['cron', 'cron builder', 'cron generator', 'cron expression', 'crontab', 'job scheduler', 'cron syntax']
  },
  'jwt-decoder': {
    name: 'JWT Decoder',
    description: 'Decode and inspect JSON Web Tokens',
    keywords: ['JWT', 'JWT decoder', 'JSON Web Token', 'token decoder', 'JWT parser', 'decode JWT', 'JWT tool']
  },
  'hash-generator': {
    name: 'Hash Generator',
    description: 'Generate MD5, SHA-1, SHA-256, and SHA-512 hashes',
    keywords: ['hash generator', 'MD5', 'SHA-256', 'SHA-1', 'SHA-512', 'hash calculator', 'checksum', 'crypto hash']
  },
  'uuid-generator': {
    name: 'UUID Generator',
    description: 'Generate unique identifiers (UUIDs/GUIDs)',
    keywords: ['UUID', 'GUID', 'UUID generator', 'unique ID', 'identifier generator', 'random UUID', 'GUID generator']
  },
  'lorem-ipsum': {
    name: 'Lorem Ipsum Generator',
    description: 'Generate placeholder text for your designs',
    keywords: ['lorem ipsum', 'placeholder text', 'dummy text', 'filler text', 'lorem generator', 'text generator']
  },
  'csv-to-json': {
    name: 'CSV to JSON Converter',
    description: 'Convert CSV data to JSON format',
    keywords: ['CSV to JSON', 'CSV converter', 'JSON converter', 'data converter', 'CSV parser', 'transform CSV']
  },
  'word-counter': {
    name: 'Word Counter',
    description: 'Count words, characters, and analyze text',
    keywords: ['word counter', 'character counter', 'word count', 'text counter', 'reading time', 'text analyzer']
  },
  'box-shadow': {
    name: 'Box Shadow Generator',
    description: 'Create CSS box shadows visually',
    keywords: ['box shadow', 'CSS shadow', 'shadow generator', 'CSS box shadow', 'shadow maker', 'drop shadow']
  },
  'glassmorphism': {
    name: 'Glassmorphism Generator',
    description: 'Create frosted glass effect CSS',
    keywords: ['glassmorphism', 'glass effect', 'frosted glass', 'glass UI', 'backdrop filter', 'glass morphism']
  },
  'neumorphism': {
    name: 'Neumorphism Generator',
    description: 'Generate soft UI neumorphic effects',
    keywords: ['neumorphism', 'soft UI', 'neumorphic design', 'neomorphism', 'soft shadow', 'UI design']
  },
  'svg-wave': {
    name: 'SVG Wave Generator',
    description: 'Create SVG wave patterns for headers and footers',
    keywords: ['SVG wave', 'wave generator', 'wave SVG', 'wave pattern', 'header wave', 'SVG shape']
  },
  'roi-calculator': {
    name: 'ROI Calculator',
    description: 'Calculate return on investment for projects',
    keywords: ['ROI calculator', 'return on investment', 'ROI', 'profit calculator', 'investment calculator', 'business calculator']
  },
  'countdown-timer': {
    name: 'Countdown Timer Generator',
    description: 'Create embeddable countdown timers',
    keywords: ['countdown timer', 'timer generator', 'countdown clock', 'event countdown', 'timer maker', 'countdown widget']
  },
  'timezone-converter': {
    name: 'Time Zone Converter',
    description: 'Convert times across multiple time zones',
    keywords: ['timezone converter', 'time zone', 'world clock', 'time converter', 'timezone tool', 'international time']
  },
  'backlink-checker': {
    name: 'Backlink Checker',
    description: 'Analyze backlinks from HTML content',
    keywords: ['backlink checker', 'link analyzer', 'SEO links', 'backlink analysis', 'link finder', 'HTML links']
  },
  'keyword-density': {
    name: 'Keyword Density Analyzer',
    description: 'Analyze keyword frequency and density in your content',
    keywords: ['keyword density', 'keyword analyzer', 'SEO keywords', 'keyword frequency', 'text analysis', 'keyword tool']
  },
  'redirect-checker': {
    name: 'Redirect Checker',
    description: 'Check URL redirects and HTTP status codes',
    keywords: ['redirect checker', 'HTTP status', '301 redirect', '302 redirect', 'URL redirect', 'status code checker']
  },
  'broken-link-checker': {
    name: 'Broken Link Checker',
    description: 'Find broken and problematic links in HTML',
    keywords: ['broken link checker', 'link validator', 'dead link', 'link checker', 'HTML validator', 'link tester']
  },
  'favicon-generator': {
    name: 'Favicon Generator',
    description: 'Generate favicons in multiple sizes for websites',
    keywords: ['favicon generator', 'favicon maker', 'icon generator', 'website icon', 'favicon creator', 'site icon']
  },
  'aspect-ratio': {
    name: 'Aspect Ratio Calculator',
    description: 'Calculate proportional dimensions for images and designs',
    keywords: ['aspect ratio', 'ratio calculator', 'image dimensions', 'proportional size', 'resize calculator', 'dimension calculator']
  },
  'tip-calculator': {
    name: 'Tip Calculator',
    description: 'Calculate tips and split bills easily',
    keywords: ['tip calculator', 'gratuity calculator', 'bill splitter', 'tip percentage', 'restaurant calculator', 'split bill']
  },
  'loan-calculator': {
    name: 'Loan Calculator',
    description: 'Calculate loan payments with detailed amortization schedule',
    keywords: ['loan calculator', 'mortgage calculator', 'loan payment', 'amortization', 'interest calculator', 'monthly payment']
  },
  'receipt-generator': {
    name: 'Receipt Generator',
    description: 'Create simple receipts with PDF export',
    keywords: ['receipt generator', 'receipt maker', 'sales receipt', 'receipt template', 'payment receipt', 'invoice receipt']
  },
  'image-resizer': {
    name: 'Image Resizer',
    description: 'Resize images to custom dimensions while maintaining quality',
    keywords: ['image resizer', 'resize image', 'image dimensions', 'scale image', 'image size', 'photo resizer']
  },
  'image-cropper': {
    name: 'Image Cropper',
    description: 'Crop images to specific areas and dimensions',
    keywords: ['image cropper', 'crop image', 'image editor', 'crop photo', 'image crop tool', 'photo cropper']
  },
  'image-format-converter': {
    name: 'Image Format Converter',
    description: 'Convert images between PNG, JPEG, and WebP formats',
    keywords: ['image converter', 'format converter', 'PNG to JPEG', 'JPEG to PNG', 'WebP converter', 'image format']
  },
  'placeholder-image': {
    name: 'Placeholder Image Generator',
    description: 'Create custom placeholder images with text',
    keywords: ['placeholder image', 'dummy image', 'image placeholder', 'placeholder generator', 'mockup image', 'test image']
  },
  'watermark-generator': {
    name: 'Watermark Generator',
    description: 'Add text watermarks to your images',
    keywords: ['watermark generator', 'add watermark', 'image watermark', 'watermark maker', 'protect image', 'copyright watermark']
  },
  'unit-converter': {
    name: 'Unit Converter',
    description: 'Convert between length, weight, temperature, and volume units',
    keywords: ['unit converter', 'measurement converter', 'length converter', 'weight converter', 'temperature converter', 'metric converter']
  },
  '2048-game': {
    name: '2048 Game',
    description: 'Play the addictive 2048 sliding number puzzle game online',
    keywords: ['2048 game', '2048 online', 'number puzzle', 'sliding puzzle', 'brain game', 'puzzle game', 'free 2048']
  },
  'wordle-game': {
    name: 'Wordle Game',
    description: 'Play Wordle - guess the 5-letter word in 6 tries',
    keywords: ['wordle', 'word game', 'wordle online', 'word puzzle', 'daily word game', 'vocabulary game', 'free wordle']
  },
  'memory-match': {
    name: 'Memory Match Game',
    description: 'Classic memory card matching game with beautiful animations',
    keywords: ['memory game', 'matching game', 'card game', 'memory match', 'concentration game', 'brain training', 'memory test']
  },
  'nonogram-game': {
    name: 'Nonogram Puzzle',
    description: 'Solve nonogram logic puzzles to reveal hidden pictures',
    keywords: ['nonogram', 'picross', 'logic puzzle', 'picture puzzle', 'grid puzzle', 'number puzzle', 'brain teaser']
  },
  'snake-game': {
    name: 'Snake Game',
    description: 'Play the classic Snake game with modern neon graphics',
    keywords: ['snake game', 'snake online', 'classic snake', 'arcade game', 'retro game', 'free snake game', 'browser game']
  },
  'color-match': {
    name: 'Color Match Game',
    description: 'Fast-paced color matching arcade game',
    keywords: ['color game', 'matching game', 'arcade game', 'reflex game', 'color match', 'quick game', 'casual game']
  },
  'reaction-test': {
    name: 'Reaction Time Test',
    description: 'Test your reaction speed and reflexes',
    keywords: ['reaction test', 'reaction time', 'reflex test', 'speed test', 'reaction game', 'benchmark test', 'reaction speed']
  },
  'typing-speed': {
    name: 'Typing Speed Test',
    description: 'Measure your typing speed in words per minute (WPM)',
    keywords: ['typing test', 'typing speed', 'WPM test', 'typing game', 'keyboard test', 'typing practice', 'words per minute']
  },
  'bubble-pop': {
    name: 'Bubble Pop Game',
    description: 'Pop matching bubbles for combos and high scores',
    keywords: ['bubble pop', 'bubble game', 'match 3', 'puzzle game', 'bubble shooter', 'casual game', 'free game']
  },
  'breakout-game': {
    name: 'Breakout Game',
    description: 'Classic brick breaker arcade game with modern graphics',
    keywords: ['breakout', 'brick breaker', 'arcade game', 'classic game', 'paddle game', 'retro game', 'free game']
  }
}

export async function generateMetadata({ params }: { params: Promise<{ 'tool-id': string }> }): Promise<Metadata> {
  const { 'tool-id': toolId } = await params
  const metadata = toolsMetadata[toolId]

  if (!metadata) {
    return {
      title: 'Tool Not Found | RedDeer',
      description: 'The requested tool was not found.'
    }
  }

  return {
    title: `${metadata.name} - Free Online Tool | RedDeer`,
    description: `${metadata.description}. Free, fast, and secure. All processing happens in your browser for complete privacy.`,
    keywords: metadata.keywords.join(', '),
    openGraph: {
      title: `${metadata.name} - Free Tool`,
      description: metadata.description,
      type: 'website',
      url: `https://reddeer.ai/tools/${toolId}`,
      siteName: 'RedDeer',
    },
    twitter: {
      card: 'summary',
      title: `${metadata.name}`,
      description: metadata.description,
    },
    alternates: {
      canonical: `https://reddeer.ai/tools/${toolId}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function ToolPage({ params }: { params: Promise<{ 'tool-id': string }> }) {
  const { 'tool-id': toolId } = await params
  const metadata = toolsMetadata[toolId]

  if (!metadata) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-base-content mb-4">Tool Not Found</h1>
          <Link href="/tools">
            <button className="btn btn-primary">Back to Tools</button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-100 dark:from-base-300 dark:via-base-200 dark:to-base-100">
      <nav className="relative z-10 bg-base-100/80 dark:bg-base-100/90 backdrop-blur-md shadow-lg border-b border-base-300 dark:border-base-content/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 relative">
              <Image 
                src="/logo.png" 
                alt="RedDeer Logo" 
                fill
                className="object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold text-primary">
              RedDeer
            </h1>
          </Link>
          <Link href="/tools">
            <button className="btn btn-ghost btn-sm gap-2">
              <ArrowLeft className="w-4 h-4" />
              All Tools
            </button>
          </Link>
        </div>
      </nav>

      <main className="relative py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link href="/tools" className="inline-flex items-center gap-2 text-base-content/60 hover:text-base-content transition-colors mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back to all tools
            </Link>
            <h1 className="text-3xl sm:text-4xl font-bold text-base-content mb-2">
              {metadata.name}
            </h1>
            <p className="text-lg text-base-content/70">
              {metadata.description}
            </p>
          </div>

          <div className="bg-base-100 dark:bg-base-200 rounded-xl shadow-xl p-4 sm:p-8">
            {toolId === 'invoice-generator' && <InvoiceGenerator />}
            {toolId === 'color-palette' && <ColorPaletteGenerator />}
            {toolId === 'gradient-generator' && <GradientGenerator />}
            {toolId === 'image-compressor' && <ImageCompressor />}
            {toolId === 'device-mockup' && <DeviceMockupGenerator />}
            {toolId === 'json-formatter' && <JSONFormatter />}
            {toolId === 'qr-code' && <QRCodeGenerator />}
            {toolId === 'speed-checker' && <WebsiteSpeedChecker />}
            {toolId === 'password-generator' && <PasswordGenerator />}
            {toolId === 'meta-tags' && <MetaTagsGenerator />}
            {toolId === 'open-graph' && <OpenGraphPreview />}
            {toolId === 'utm-builder' && <UTMLinkBuilder />}
            {toolId === 'sitemap-generator' && <SitemapGenerator />}
            {toolId === 'robots-txt' && <RobotsTxtGenerator />}
            {toolId === 'privacy-policy' && <PrivacyPolicyGenerator />}
            {toolId === 'email-signature' && <EmailSignatureGenerator />}
            {toolId === 'cron-builder' && <CronBuilder />}
            {toolId === 'jwt-decoder' && <JWTDecoder />}
            {toolId === 'hash-generator' && <HashGenerator />}
            {toolId === 'uuid-generator' && <UUIDGenerator />}
            {toolId === 'lorem-ipsum' && <LoremIpsumGenerator />}
            {toolId === 'csv-to-json' && <CSVToJSONConverter />}
            {toolId === 'word-counter' && <WordCounter />}
            {toolId === 'box-shadow' && <BoxShadowGenerator />}
            {toolId === 'glassmorphism' && <GlassmorphismGenerator />}
            {toolId === 'neumorphism' && <NeumorphismGenerator />}
            {toolId === 'svg-wave' && <SVGWaveGenerator />}
            {toolId === 'roi-calculator' && <ROICalculator />}
            {toolId === 'countdown-timer' && <CountdownTimerGenerator />}
            {toolId === 'timezone-converter' && <TimeZoneConverter />}
            {toolId === 'backlink-checker' && <BacklinkChecker />}
            {toolId === 'keyword-density' && <KeywordDensityAnalyzer />}
            {toolId === 'redirect-checker' && <RedirectChecker />}
            {toolId === 'broken-link-checker' && <BrokenLinkChecker />}
            {toolId === 'favicon-generator' && <FaviconGenerator />}
            {toolId === 'aspect-ratio' && <AspectRatioCalculator />}
            {toolId === 'tip-calculator' && <TipCalculator />}
            {toolId === 'loan-calculator' && <LoanCalculator />}
            {toolId === 'receipt-generator' && <ReceiptGenerator />}
            {toolId === 'image-resizer' && <ImageResizer />}
            {toolId === 'image-cropper' && <ImageCropper />}
            {toolId === 'image-format-converter' && <ImageFormatConverter />}
            {toolId === 'placeholder-image' && <PlaceholderImageGenerator />}
            {toolId === 'watermark-generator' && <WatermarkGenerator />}
            {toolId === 'unit-converter' && <UnitConverter />}
            {toolId === '2048-game' && <Game2048 />}
            {toolId === 'wordle-game' && <WordleGame />}
            {toolId === 'memory-match' && <MemoryMatch />}
            {toolId === 'nonogram-game' && <NonogramGame />}
            {toolId === 'snake-game' && <SnakeGame />}
            {toolId === 'color-match' && <ColorMatch />}
            {toolId === 'reaction-test' && <ReactionTest />}
            {toolId === 'typing-speed' && <TypingSpeedTest />}
            {toolId === 'bubble-pop' && <BubblePop />}
            {toolId === 'breakout-game' && <Breakout />}
          </div>
        </div>
      </main>
    </div>
  )
}

