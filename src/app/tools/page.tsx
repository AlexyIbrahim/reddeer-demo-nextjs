'use client'
import ToolRequestForm from '@/components/ToolRequestForm'
import {
    AlertTriangle, ArrowLeft, Box, Calculator, Clock, Code2, Crop, DollarSign,
    ExternalLink, FileText, Gamepad2, Gauge, Globe, Hash, Heart,
    ImageDown,
    Image as ImageIcon,
    ImagePlus,
    Keyboard,
    Link as LinkIcon, Lock, Mail, Palette, QrCode, Receipt, RefreshCw, Ruler,
    Search, Shield, Smartphone, Sparkles, Target, TrendingUp, Type, Users, Waves, X, Zap
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

const toolsByCategory = {
  marketing: [
    { id: 'meta-tags', name: 'Meta Tags Generator', description: 'Generate SEO meta tags with live preview', icon: Globe, available: true, color: 'primary' },
    { id: 'open-graph', name: 'Open Graph Preview', description: 'Preview how links appear on social media', icon: Users, available: true, color: 'secondary' },
    { id: 'utm-builder', name: 'UTM Link Builder', description: 'Create campaign tracking URLs', icon: LinkIcon, available: true, color: 'accent' },
    { id: 'sitemap-generator', name: 'Sitemap Generator', description: 'Create XML sitemaps from URL lists', icon: FileText, available: true, color: 'info' },
    { id: 'robots-txt', name: 'Robots.txt Generator', description: 'Visual robots.txt file creator', icon: Shield, available: true, color: 'success' },
    { id: 'privacy-policy', name: 'Privacy Policy Generator', description: 'Template-based privacy policy creator', icon: Shield, available: true, color: 'warning' },
    { id: 'email-signature', name: 'Email Signature Generator', description: 'Create professional HTML email signatures', icon: Mail, available: true, color: 'error' },
    { id: 'backlink-checker', name: 'Backlink Checker', description: 'Analyze backlinks from HTML content', icon: ExternalLink, available: true, color: 'primary' },
    { id: 'keyword-density', name: 'Keyword Density Analyzer', description: 'Analyze keyword frequency and density', icon: Search, available: true, color: 'secondary' },
    { id: 'redirect-checker', name: 'Redirect Checker', description: 'Check URL redirects and HTTP status codes', icon: RefreshCw, available: true, color: 'accent' },
    { id: 'broken-link-checker', name: 'Broken Link Checker', description: 'Find broken links in HTML content', icon: AlertTriangle, available: true, color: 'warning' }
  ],
  developer: [
    { id: 'json-formatter', name: 'JSON Formatter', description: 'Format, validate, and beautify JSON data', icon: Code2, available: true, color: 'warning' },
    { id: 'cron-builder', name: 'Cron Expression Builder', description: 'Visual cron schedule creator with readable format', icon: Clock, available: true, color: 'primary' },
    { id: 'jwt-decoder', name: 'JWT Decoder', description: 'Decode and inspect JSON Web Tokens', icon: Lock, available: true, color: 'secondary' },
    { id: 'hash-generator', name: 'Hash Generator', description: 'Generate MD5, SHA-1, SHA-256, SHA-512 hashes', icon: Hash, available: true, color: 'accent' },
    { id: 'uuid-generator', name: 'UUID Generator', description: 'Generate v4 UUIDs in bulk', icon: Hash, available: true, color: 'info' },
    { id: 'lorem-ipsum', name: 'Lorem Ipsum Generator', description: 'Generate placeholder text for designs', icon: Type, available: true, color: 'success' },
    { id: 'csv-to-json', name: 'CSV to JSON Converter', description: 'Transform CSV data to JSON format', icon: Code2, available: true, color: 'warning' },
    { id: 'word-counter', name: 'Word Counter', description: 'Analyze text with word count, reading time, and more', icon: FileText, available: true, color: 'error' },
    { id: 'password-generator', name: 'Password Generator', description: 'Generate secure passwords with custom options', icon: Lock, available: true, color: 'primary' },
    { id: 'qr-code', name: 'QR Code Generator', description: 'Generate QR codes for URLs and text', icon: QrCode, available: true, color: 'secondary' }
  ],
  design: [
    { id: 'color-palette', name: 'Color Palette Generator', description: 'Generate beautiful color palettes', icon: Palette, available: true, color: 'secondary' },
    { id: 'gradient-generator', name: 'Gradient Generator', description: 'Create CSS gradients with live preview', icon: Sparkles, available: true, color: 'accent' },
    { id: 'device-mockup', name: 'Device Mockup Generator', description: 'Display designs in realistic device frames', icon: Smartphone, available: true, color: 'success' },
    { id: 'box-shadow', name: 'Box Shadow Generator', description: 'Visual CSS box shadow builder', icon: Box, available: true, color: 'info' },
    { id: 'glassmorphism', name: 'Glassmorphism Generator', description: 'Create frosted glass effect styles', icon: Sparkles, available: true, color: 'warning' },
    { id: 'neumorphism', name: 'Neumorphism Generator', description: 'Generate soft UI neumorphic effects', icon: Box, available: true, color: 'error' },
    { id: 'svg-wave', name: 'SVG Wave Generator', description: 'Create wave patterns for headers', icon: Waves, available: true, color: 'primary' },
    { id: 'favicon-generator', name: 'Favicon Generator', description: 'Generate favicons in multiple sizes', icon: ImageIcon, available: true, color: 'secondary' },
    { id: 'aspect-ratio', name: 'Aspect Ratio Calculator', description: 'Calculate proportional dimensions', icon: Ruler, available: true, color: 'accent' }
  ],
  business: [
    { id: 'invoice-generator', name: 'Invoice Generator', description: 'Create professional invoices with PDF export', icon: FileText, available: true, color: 'primary' },
    { id: 'roi-calculator', name: 'ROI Calculator', description: 'Calculate return on investment', icon: TrendingUp, available: true, color: 'secondary' },
    { id: 'countdown-timer', name: 'Countdown Timer', description: 'Generate embeddable countdown timers', icon: Clock, available: true, color: 'accent' },
    { id: 'tip-calculator', name: 'Tip Calculator', description: 'Calculate tips and split bills', icon: DollarSign, available: true, color: 'info' },
    { id: 'loan-calculator', name: 'Loan Calculator', description: 'Calculate loan payments with amortization', icon: Calculator, available: true, color: 'success' },
    { id: 'receipt-generator', name: 'Receipt Generator', description: 'Create simple receipts with PDF export', icon: Receipt, available: true, color: 'warning' }
  ],
  image: [
    { id: 'image-compressor', name: 'Image Compressor', description: 'Compress images without quality loss', icon: ImageDown, available: true, color: 'primary' },
    { id: 'image-resizer', name: 'Image Resizer', description: 'Resize images to custom dimensions', icon: ImagePlus, available: true, color: 'secondary' },
    { id: 'image-cropper', name: 'Image Cropper', description: 'Crop images to specific areas', icon: Crop, available: true, color: 'accent' },
    { id: 'image-format-converter', name: 'Image Format Converter', description: 'Convert between PNG, JPEG, WebP', icon: RefreshCw, available: true, color: 'info' },
    { id: 'placeholder-image', name: 'Placeholder Image Generator', description: 'Create placeholder images with text', icon: ImageIcon, available: true, color: 'success' },
    { id: 'watermark-generator', name: 'Watermark Generator', description: 'Add watermarks to images', icon: Type, available: true, color: 'warning' }
  ],
  utility: [
    { id: 'timezone-converter', name: 'Time Zone Converter', description: 'Compare times across multiple time zones', icon: Globe, available: true, color: 'info' },
    { id: 'speed-checker', name: 'Website Speed Checker', description: 'Test website performance', icon: Gauge, available: true, color: 'warning' },
    { id: 'unit-converter', name: 'Unit Converter', description: 'Convert length, weight, temperature, volume', icon: Ruler, available: true, color: 'success' }
  ],
  games: [
    { id: '2048-game', name: '2048', description: 'Addictive sliding number puzzle game', icon: Gamepad2, available: true, color: 'primary' },
    { id: 'wordle-game', name: 'Wordle', description: 'Guess the 5-letter word in 6 tries', icon: Type, available: true, color: 'secondary' },
    { id: 'memory-match', name: 'Memory Match', description: 'Find matching pairs in this card game', icon: Heart, available: true, color: 'accent' },
    { id: 'nonogram-game', name: 'Nonogram', description: 'Solve logic puzzles to reveal pictures', icon: Target, available: true, color: 'info' },
    { id: 'snake-game', name: 'Snake', description: 'Classic snake game with modern graphics', icon: Waves, available: true, color: 'success' },
    { id: 'color-match', name: 'Color Match', description: 'Match falling colors before they reach bottom', icon: Palette, available: true, color: 'warning' },
    { id: 'reaction-test', name: 'Reaction Test', description: 'Test your reaction speed and reflexes', icon: Zap, available: true, color: 'error' },
    { id: 'typing-speed', name: 'Typing Speed Test', description: 'Measure your typing speed in WPM', icon: Keyboard, available: true, color: 'primary' },
    { id: 'bubble-pop', name: 'Bubble Pop', description: 'Pop matching bubbles for combos and high scores', icon: Sparkles, available: true, color: 'info' },
    { id: 'breakout-game', name: 'Breakout', description: 'Classic brick breaker arcade game', icon: Target, available: true, color: 'warning' }
  ]
}

const categories = [
  { id: 'marketing', name: 'Marketing', count: 11 },
  { id: 'business', name: 'Business', count: 6 },
  { id: 'design', name: 'Design', count: 9 },
  { id: 'developer', name: 'Developer', count: 10 },
  { id: 'image', name: 'Image', count: 6 },
  { id: 'utility', name: 'Utility', count: 3 },
  { id: 'games', name: 'Games', count: 10 }
]

export default function ToolsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('')
  const [categoryProgress, setCategoryProgress] = useState<Record<string, number>>({})

  const allTools = useMemo(() => {
    return Object.entries(toolsByCategory).flatMap(([category, tools]) =>
      tools.map(tool => ({ ...tool, category }))
    )
  }, [])

  const filteredTools = useMemo(() => {
    if (!searchQuery.trim()) return null
    
    const query = searchQuery.toLowerCase()
    return allTools.filter(tool =>
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query)
    )
  }, [searchQuery, allTools])

  useEffect(() => {
    if (searchQuery) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id.replace('-section', '')
          const rect = entry.boundingClientRect
          const viewportHeight = window.innerHeight
          
          
          const sectionTop = rect.top
          const sectionBottom = rect.bottom
          const sectionHeight = rect.height
          
          let progress = 0
          if (sectionTop <= 0 && sectionBottom >= 0) {
            
            const visibleHeight = Math.min(sectionBottom, viewportHeight) - Math.max(sectionTop, 0)
            progress = Math.max(0, Math.min(1, visibleHeight / sectionHeight))
          } else if (sectionTop > 0) {
            
            progress = 0
          } else if (sectionBottom <= 0) {
            
            progress = 1
          }
          
          setCategoryProgress(prev => {
            const currentProgress = prev[id] || 0
            let finalProgress = currentProgress
            
            
            if (sectionBottom <= 0) {
              finalProgress = 1
            }
            
            else if (sectionTop > 0) {
              finalProgress = 0
            }
            
            
            else {
              finalProgress = Math.max(currentProgress, progress)
            }
            
            return { ...prev, [id]: finalProgress }
          })
          
          
          if (progress > 0.3) {
            setActiveCategory(id)
          }
        })
      },
      { 
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
      }
    )

    categories.forEach((cat) => {
      const element = document.getElementById(`${cat.id}-section`)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [searchQuery])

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
          <Link href="/">
            <button className="btn btn-ghost btn-sm gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
          </Link>
        </div>
      </nav>

      <main className="relative">
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center mb-4 badge badge-lg badge-primary gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Free Tools</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-base-content mb-6">
                Professional Tools,{' '}
                <span className="gradient-text">Absolutely Free</span>
              </h1>
              <p className="text-lg sm:text-xl text-base-content/70 max-w-3xl mx-auto leading-relaxed">
                Powerful web-based tools to help you work smarter. No signup required, 
                everything runs in your browser, and your data never leaves your device.
              </p>
            </div>

            <div className="max-w-2xl mx-auto mb-12">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="w-5 h-5 text-base-content/40" />
                </div>
                <input
                  type="text"
                  placeholder="Search tools..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input input-bordered w-full pl-12 pr-12 py-6 text-lg"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-base-content/40 hover:text-base-content"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {!searchQuery && (
              <div className="sticky top-0 z-20 bg-base-100/95 dark:bg-base-200/95 backdrop-blur-md border-y border-base-300 dark:border-base-content/10 mb-12 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
                <div className="max-w-7xl mx-auto py-4">
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {categories.map((cat) => (
                      <a key={cat.id} href={`#${cat.id}-section`}>
                        <button
                          className={`btn btn-sm gap-2 whitespace-nowrap transition-all ${
                            activeCategory === cat.id
                              ? 'btn-primary'
                              : 'btn-ghost'
                          }`}
                        >
                          {cat.name} ({cat.count})
                        </button>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <aside className="hidden xl:block fixed right-8 top-1/2 -translate-y-1/2 z-20">
              <div className="flex flex-col items-center space-y-4">
                {categories.map((cat, index) => {
                  const progress = categoryProgress[cat.id] || 0
                  const isActive = activeCategory === cat.id
                  const completedSections = categories.slice(0, index).filter(c => (categoryProgress[c.id] || 0) >= 0.8).length
                  
                  return (
                    <a
                      key={cat.id}
                      href={`#${cat.id}-section`}
                      className="group flex items-center justify-center"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`text-xs font-medium transition-all duration-300 whitespace-nowrap w-20 text-right ${
                            isActive || progress > 0
                              ? 'opacity-100 text-primary'
                              : 'opacity-0 group-hover:opacity-100 text-base-content/60'
                          }`}
                        >
                          {cat.name}
                        </div>
                        <div className="flex flex-col items-center justify-center">
                          <div className="w-1 h-12 bg-base-content/10 rounded-full relative overflow-hidden">
                            <div
                              className={`absolute top-0 left-0 w-full rounded-full transition-all duration-300 ${
                                progress > 0
                                  ? 'bg-primary'
                                  : completedSections > index
                                    ? 'bg-primary/30'
                                    : 'bg-transparent'
                              }`}
                              style={{
                                height: `${Math.max(0, Math.min(100, progress * 100))}%`
                              }}
                            />
                          </div>
                          <div
                            className={`text-[10px] font-medium mt-1 transition-colors duration-300 ${
                              isActive || progress > 0
                                ? 'text-primary'
                                : 'text-base-content/40 group-hover:text-base-content/60'
                            }`}
                          >
                            {cat.count}
                          </div>
                        </div>
                      </div>
                    </a>
                  )
                })}
              </div>
            </aside>

            {filteredTools !== null ? (
              <div className="space-y-8">
                <div className="text-center">
                  <p className="text-base-content/60">
                    Found {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'}
                  </p>
                </div>
                {filteredTools.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredTools.map((tool) => {
                      const Icon = tool.icon
                      return (
                        <div
                          key={tool.id}
                          className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 dark:border-base-content/10 hover:-translate-y-2"
                        >
                          <div className="card-body">
                            <div className={`w-16 h-16 bg-${tool.color}/10 rounded-2xl flex items-center justify-center mb-4`}>
                              <Icon className={`w-8 h-8 text-${tool.color}`} />
                            </div>
                            <div className="mb-2">
                              <span className="badge badge-sm capitalize">{tool.category}</span>
                            </div>
                            <h3 className="card-title text-xl mb-2">{tool.name}</h3>
                            <p className="text-sm text-base-content/60 mb-4 flex-grow">{tool.description}</p>
                            <div className="card-actions">
                              <Link href={`/tools/${tool.id}`} className="w-full">
                                <button className={`btn btn-${tool.color} btn-block gap-2`}>
                                  Try it
                                  <span>→</span>
                                </button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🔍</div>
                    <h3 className="text-2xl font-bold text-base-content mb-2">No tools found</h3>
                    <p className="text-base-content/60">Try a different search term</p>
                  </div>
                )}
              </div>
            ) : (
            <div className="space-y-16">
              <section id="marketing-section">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-base-content mb-2">Marketing Tools (11)</h2>
                  <p className="text-sm text-base-content/60">SEO, social media, and campaign tools for marketers</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {toolsByCategory.marketing.map((tool) => {
                    const Icon = tool.icon
                    return (
                      <div
                        key={tool.id}
                        className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 dark:border-base-content/10 hover:-translate-y-2"
                      >
                        <div className="card-body">
                          <div className={`w-16 h-16 bg-${tool.color}/10 rounded-2xl flex items-center justify-center mb-4`}>
                            <Icon className={`w-8 h-8 text-${tool.color}`} />
                          </div>
                          <h3 className="card-title text-xl mb-2">{tool.name}</h3>
                          <p className="text-sm text-base-content/60 mb-4 flex-grow">{tool.description}</p>
                          <div className="card-actions">
                            <Link href={`/tools/${tool.id}`} className="w-full">
                              <button className={`btn btn-${tool.color} btn-block gap-2`}>
                                Try it
                                <span>→</span>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>

              <section id="business-section">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-base-content mb-2">Business Tools (6)</h2>
                  <p className="text-sm text-base-content/60">Professional tools to streamline your business operations</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {toolsByCategory.business.map((tool) => {
                    const Icon = tool.icon
                    return (
                      <div
                        key={tool.id}
                        className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 dark:border-base-content/10 hover:-translate-y-2"
                      >
                        <div className="card-body">
                          <div className={`w-16 h-16 bg-${tool.color}/10 rounded-2xl flex items-center justify-center mb-4`}>
                            <Icon className={`w-8 h-8 text-${tool.color}`} />
                          </div>
                          <h3 className="card-title text-xl mb-2">{tool.name}</h3>
                          <p className="text-sm text-base-content/60 mb-4 flex-grow">{tool.description}</p>
                          <div className="card-actions">
                            <Link href={`/tools/${tool.id}`} className="w-full">
                              <button className={`btn btn-${tool.color} btn-block gap-2`}>
                                Try it
                                <span>→</span>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>

              <section id="design-section">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-base-content mb-2">Design Tools (9)</h2>
                  <p className="text-sm text-base-content/60">Creative tools for designers and visual creators</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {toolsByCategory.design.map((tool) => {
                    const Icon = tool.icon
                    return (
                      <div
                        key={tool.id}
                        className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 dark:border-base-content/10 hover:-translate-y-2"
                      >
                        <div className="card-body">
                          <div className={`w-16 h-16 bg-${tool.color}/10 rounded-2xl flex items-center justify-center mb-4`}>
                            <Icon className={`w-8 h-8 text-${tool.color}`} />
                          </div>
                          <h3 className="card-title text-xl mb-2">{tool.name}</h3>
                          <p className="text-sm text-base-content/60 mb-4 flex-grow">{tool.description}</p>
                          <div className="card-actions">
                            <Link href={`/tools/${tool.id}`} className="w-full">
                              <button className={`btn btn-${tool.color} btn-block gap-2`}>
                                Try it
                                <span>→</span>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>

              <section id="developer-section">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-base-content mb-2">Developer Tools (10)</h2>
                  <p className="text-sm text-base-content/60">Essential utilities for developers and programmers</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {toolsByCategory.developer.map((tool) => {
                    const Icon = tool.icon
                    return (
                      <div
                        key={tool.id}
                        className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 dark:border-base-content/10 hover:-translate-y-2"
                      >
                        <div className="card-body">
                          <div className={`w-16 h-16 bg-${tool.color}/10 rounded-2xl flex items-center justify-center mb-4`}>
                            <Icon className={`w-8 h-8 text-${tool.color}`} />
                          </div>
                          <h3 className="card-title text-xl mb-2">{tool.name}</h3>
                          <p className="text-sm text-base-content/60 mb-4 flex-grow">{tool.description}</p>
                          <div className="card-actions">
                            <Link href={`/tools/${tool.id}`} className="w-full">
                              <button className={`btn btn-${tool.color} btn-block gap-2`}>
                                Try it
                                <span>→</span>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>

              <section id="image-section">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-base-content mb-2">Image Tools (6)</h2>
                  <p className="text-sm text-base-content/60">Powerful image processing and manipulation tools</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {toolsByCategory.image.map((tool) => {
                    const Icon = tool.icon
                    return (
                      <div
                        key={tool.id}
                        className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 dark:border-base-content/10 hover:-translate-y-2"
                      >
                        <div className="card-body">
                          <div className={`w-16 h-16 bg-${tool.color}/10 rounded-2xl flex items-center justify-center mb-4`}>
                            <Icon className={`w-8 h-8 text-${tool.color}`} />
                          </div>
                          <h3 className="card-title text-xl mb-2">{tool.name}</h3>
                          <p className="text-sm text-base-content/60 mb-4 flex-grow">{tool.description}</p>
                          <div className="card-actions">
                            <Link href={`/tools/${tool.id}`} className="w-full">
                              <button className={`btn btn-${tool.color} btn-block gap-2`}>
                                Try it
                                <span>→</span>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>

              <section id="utility-section">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-base-content mb-2">Utility Tools (3)</h2>
                  <p className="text-sm text-base-content/60">Handy utilities for everyday tasks</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {toolsByCategory.utility.map((tool) => {
                    const Icon = tool.icon
                    return (
                      <div
                        key={tool.id}
                        className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 dark:border-base-content/10 hover:-translate-y-2"
                      >
                        <div className="card-body">
                          <div className={`w-16 h-16 bg-${tool.color}/10 rounded-2xl flex items-center justify-center mb-4`}>
                            <Icon className={`w-8 h-8 text-${tool.color}`} />
                          </div>
                          <h3 className="card-title text-xl mb-2">{tool.name}</h3>
                          <p className="text-sm text-base-content/60 mb-4 flex-grow">{tool.description}</p>
                          <div className="card-actions">
                            <Link href={`/tools/${tool.id}`} className="w-full">
                              <button className={`btn btn-${tool.color} btn-block gap-2`}>
                                Try it
                                <span>→</span>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>

              <section id="games-section">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-base-content mb-2">Games (8)</h2>
                  <p className="text-sm text-base-content/60">Fun and challenging browser games</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {toolsByCategory.games.map((tool) => {
                    const Icon = tool.icon
                    return (
                      <div
                        key={tool.id}
                        className="card bg-base-100 dark:bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 dark:border-base-content/10 hover:-translate-y-2"
                      >
                        <div className="card-body">
                          <div className={`w-16 h-16 bg-${tool.color}/10 rounded-2xl flex items-center justify-center mb-4`}>
                            <Icon className={`w-8 h-8 text-${tool.color}`} />
                          </div>
                          <h3 className="card-title text-xl mb-2">{tool.name}</h3>
                          <p className="text-sm text-base-content/60 mb-4 flex-grow">{tool.description}</p>
                          <div className="card-actions">
                            <Link href={`/tools/${tool.id}`} className="w-full">
                              <button className={`btn btn-${tool.color} btn-block gap-2`}>
                                Play
                                <span>→</span>
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            </div>
            )}

            <div className="mt-16 max-w-3xl mx-auto">
              <ToolRequestForm />
            </div>

            <div className="mt-16 text-center">
              <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-2xl max-w-3xl mx-auto">
                <div className="card-body">
                  <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                    Need Custom Development?
                  </h2>
                  <p className="text-lg opacity-90 mb-6">
                    These tools showcase just a glimpse of what we can build for you. 
                    Let&apos;s create something amazing together.
                  </p>
                  <div className="card-actions justify-center">
                    <Link href="/#contact">
                      <button className="btn btn-lg bg-base-100 text-primary hover:bg-base-200 border-0">
                        Get In Touch
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

