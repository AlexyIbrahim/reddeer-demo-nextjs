'use client'
import { Download, Upload, X } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function DeviceMockupGenerator() {
  const [screenshot, setScreenshot] = useState<string>('')
  const [device, setDevice] = useState<'iphone15' | 'iphone15pro' | 'macbook' | 'ipad' | 'android'>('iphone15')
  const [background, setBackground] = useState('#F3F4F6')
  const [shadow, setShadow] = useState(true)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setScreenshot(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const clearImage = () => {
    setScreenshot('')
  }

  const downloadMockup = () => {
    const mockupElement = document.getElementById('mockup-preview')
    if (!mockupElement) return

    import('html2canvas').then(({ default: html2canvas }) => {
      html2canvas(mockupElement, {
        backgroundColor: background,
        scale: 2
      }).then(canvas => {
        const url = canvas.toDataURL('image/png')
        const link = document.createElement('a')
        link.download = `mockup-${device}-${Date.now()}.png`
        link.href = url
        link.click()
      })
    })
  }

  const getDeviceFrame = () => {
    const shadowClass = shadow ? 'shadow-2xl' : ''
    
    switch (device) {
      case 'iphone15':
        return (
          <div className={`relative ${shadowClass}`} style={{ width: '280px' }}>
            <div className="bg-black rounded-[50px] p-3">
              <div className="bg-gray-900 rounded-[42px] p-1">
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-10"></div>
                <div className="rounded-[38px] overflow-hidden bg-white" style={{ aspectRatio: '9/19.5' }}>
                  {screenshot ? (
                    <img src={screenshot} alt="Screenshot" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                      Upload Screenshot
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'iphone15pro':
        return (
          <div className={`relative ${shadowClass}`} style={{ width: '300px' }}>
            <div className="bg-gray-800 rounded-[55px] p-3">
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-gray-900 rounded-full z-10 flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-gray-700 rounded-full"></div>
                <div className="w-16 h-3 bg-gray-950 rounded-full"></div>
              </div>
              <div className="bg-gray-900 rounded-[48px] p-2">
                <div className="rounded-[42px] overflow-hidden bg-white" style={{ aspectRatio: '9/19.5' }}>
                  {screenshot ? (
                    <img src={screenshot} alt="Screenshot" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                      Upload Screenshot
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'android':
        return (
          <div className={`relative ${shadowClass}`} style={{ width: '280px' }}>
            <div className="bg-gray-800 rounded-[45px] p-2">
              <div className="bg-black rounded-[40px] p-1">
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-6 bg-gray-900 rounded-full z-10 flex items-center justify-center gap-1">
                  <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
                  <div className="w-12 h-2 bg-gray-950 rounded-full"></div>
                </div>
                <div className="rounded-[36px] overflow-hidden bg-white" style={{ aspectRatio: '9/20' }}>
                  {screenshot ? (
                    <img src={screenshot} alt="Screenshot" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                      Upload Screenshot
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'macbook':
        return (
          <div className={`relative ${shadowClass}`} style={{ width: '600px' }}>
            <div className="bg-gray-800 rounded-t-2xl p-2 pt-6">
              <div className="bg-black rounded-t-lg overflow-hidden" style={{ aspectRatio: '16/10' }}>
                {screenshot ? (
                  <img src={screenshot} alt="Screenshot" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                    Upload Screenshot
                  </div>
                )}
              </div>
            </div>
            <div className="bg-gray-700 h-2 rounded-b-2xl"></div>
            <div className="bg-gray-600 h-1 w-48 mx-auto rounded-b-lg"></div>
          </div>
        )
      
      case 'ipad':
        return (
          <div className={`relative ${shadowClass}`} style={{ width: '500px' }}>
            <div className="bg-gray-800 rounded-[40px] p-4">
              <div className="bg-black rounded-[32px] p-2">
                <div className="rounded-[28px] overflow-hidden bg-white" style={{ aspectRatio: '4/3' }}>
                  {screenshot ? (
                    <img src={screenshot} alt="Screenshot" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                      Upload Screenshot
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Upload Screenshot</h3>
              
              {!screenshot ? (
                <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-base-content/20 rounded-lg cursor-pointer hover:border-primary transition-colors">
                  <Upload className="w-8 h-8 text-base-content/40 mb-2" />
                  <p className="text-sm text-base-content/60 mb-1">Click to upload</p>
                  <p className="text-xs text-base-content/40">PNG, JPG, WebP</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              ) : (
                <div className="relative">
                  <img src={screenshot} alt="Uploaded" className="w-full rounded-lg" />
                  <button
                    onClick={clearImage}
                    className="btn btn-circle btn-sm btn-error absolute top-2 right-2"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Device Type</h3>
              
              <div className="space-y-2">
                <button
                  onClick={() => setDevice('iphone15')}
                  className={`btn btn-block justify-start ${device === 'iphone15' ? 'btn-primary' : 'btn-outline'}`}
                >
                  📱 iPhone 15
                </button>
                <button
                  onClick={() => setDevice('iphone15pro')}
                  className={`btn btn-block justify-start ${device === 'iphone15pro' ? 'btn-primary' : 'btn-outline'}`}
                >
                  📱 iPhone 15 Pro
                </button>
                <button
                  onClick={() => setDevice('android')}
                  className={`btn btn-block justify-start ${device === 'android' ? 'btn-primary' : 'btn-outline'}`}
                >
                  📱 Android Phone
                </button>
                <button
                  onClick={() => setDevice('ipad')}
                  className={`btn btn-block justify-start ${device === 'ipad' ? 'btn-primary' : 'btn-outline'}`}
                >
                  📟 iPad
                </button>
                <button
                  onClick={() => setDevice('macbook')}
                  className={`btn btn-block justify-start ${device === 'macbook' ? 'btn-primary' : 'btn-outline'}`}
                >
                  💻 MacBook
                </button>
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Customization</h3>
              
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Background Color</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    className="w-12 h-12 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    className="input input-bordered flex-1"
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label cursor-pointer">
                  <span className="label-text">Drop Shadow</span>
                  <input
                    type="checkbox"
                    checked={shadow}
                    onChange={(e) => setShadow(e.target.checked)}
                    className="checkbox checkbox-primary"
                  />
                </label>
              </div>
            </div>
          </div>

          {screenshot && (
            <button
              onClick={downloadMockup}
              className="btn btn-primary btn-block btn-lg gap-2"
            >
              <Download className="w-5 h-5" />
              Download Mockup
            </button>
          )}
        </div>

        <div className="lg:col-span-2">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg sticky top-4">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Preview</h3>
              
              <div
                id="mockup-preview"
                className="flex items-center justify-center p-8 rounded-lg min-h-[600px]"
                style={{ backgroundColor: background }}
              >
                {getDeviceFrame()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Usage Tips</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Upload a screenshot of your app or website</li>
            <li>• Choose from various device frames (iPhone, Android, iPad, MacBook)</li>
            <li>• Customize background color to match your branding</li>
            <li>• Perfect for App Store screenshots, portfolios, and presentations</li>
            <li>• All processing happens in your browser - images stay private</li>
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <TipJar />
      </div>
    </div>
  )
}

