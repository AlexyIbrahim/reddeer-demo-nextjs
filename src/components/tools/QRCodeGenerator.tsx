'use client'
import { Download } from 'lucide-react'
import QRCode from 'qrcode'
import { useEffect, useRef, useState } from 'react'
import TipJar from '../TipJar'

export default function QRCodeGenerator() {
  const [inputData, setInputData] = useState('')
  const [qrData, setQrData] = useState('')
  const [options, setOptions] = useState({
    size: 300,
    fgColor: '#000000',
    bgColor: '#ffffff',
    errorLevel: 'M' as 'L' | 'M' | 'Q' | 'H'
  })
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (qrData && canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        qrData,
        {
          width: options.size,
          color: {
            dark: options.fgColor,
            light: options.bgColor
          },
          errorCorrectionLevel: options.errorLevel
        },
        (error: Error | null | undefined) => {
          if (error) console.error(error)
        }
      )
    }
  }, [qrData, options])

  const generateQR = () => {
    if (inputData.trim()) {
      setQrData(inputData)
    }
  }

  const downloadQR = () => {
    if (canvasRef.current) {
      const url = canvasRef.current.toDataURL('image/png')
      const link = document.createElement('a')
      link.download = 'qrcode.png'
      link.href = url
      link.click()
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">QR Code Content</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">Enter text or URL</span>
              </label>
              <textarea
                value={inputData}
                onChange={(e) => setInputData(e.target.value)}
                className="textarea textarea-bordered h-32"
                placeholder="https://example.com or any text..."
              />
            </div>

            <button
              onClick={generateQR}
              className="btn btn-primary btn-block mt-4"
              disabled={!inputData.trim()}
            >
              Generate QR Code
            </button>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Quick Templates</h3>
            
            <div className="space-y-2">
              <button
                onClick={() => setInputData('https://YOUR_WEBSITE_HERE.com')}
                className="btn btn-outline btn-sm btn-block justify-start"
              >
                Website URL
              </button>
              <button
                onClick={() => setInputData('mailto:YOUR_EMAIL_HERE@example.com')}
                className="btn btn-outline btn-sm btn-block justify-start"
              >
                Email Address
              </button>
              <button
                onClick={() => setInputData('tel:YOUR_PHONE_NUMBER_HERE')}
                className="btn btn-outline btn-sm btn-block justify-start"
              >
                Phone Number
              </button>
              <button
                onClick={() => setInputData('WIFI:T:WPA;S:YOUR_WIFI_NAME_HERE;P:YOUR_WIFI_PASSWORD_HERE;;')}
                className="btn btn-outline btn-sm btn-block justify-start"
              >
                WiFi Network
              </button>
              <button
                onClick={() => setInputData('geo:YOUR_LATITUDE_HERE,YOUR_LONGITUDE_HERE')}
                className="btn btn-outline btn-sm btn-block justify-start"
              >
                Location
              </button>
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Size</h3>
            
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="150"
                max="600"
                step="50"
                value={options.size}
                onChange={(e) => setOptions({ ...options, size: parseInt(e.target.value) })}
                className="range range-primary flex-1"
              />
              <div className="badge badge-lg badge-primary font-bold">{options.size}px</div>
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Colors</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Foreground</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={options.fgColor}
                    onChange={(e) => setOptions({ ...options, fgColor: e.target.value })}
                    className="w-12 h-12 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={options.fgColor}
                    onChange={(e) => setOptions({ ...options, fgColor: e.target.value })}
                    className="input input-bordered input-sm flex-1"
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Background</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={options.bgColor}
                    onChange={(e) => setOptions({ ...options, bgColor: e.target.value })}
                    className="w-12 h-12 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={options.bgColor}
                    onChange={(e) => setOptions({ ...options, bgColor: e.target.value })}
                    className="input input-bordered input-sm flex-1"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Error Correction Level</h3>
            
            <div className="form-control">
              <select
                value={options.errorLevel}
                onChange={(e) => setOptions({ ...options, errorLevel: e.target.value as 'L' | 'M' | 'Q' | 'H' })}
                className="select select-bordered"
              >
                <option value="L">Low (7%)</option>
                <option value="M">Medium (15%)</option>
                <option value="Q">Quartile (25%)</option>
                <option value="H">High (30%)</option>
              </select>
              <label className="label">
                <span className="label-text-alt">Higher levels allow QR code to work even if partially damaged</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg sticky top-4">
          <div className="card-body items-center">
            <h3 className="text-xl font-bold mb-4">Preview</h3>
            
            {qrData ? (
              <>
                <div className="bg-white p-8 rounded-lg shadow-inner">
                  <canvas ref={canvasRef} />
                </div>
                
                <button
                  onClick={downloadQR}
                  className="btn btn-primary btn-block gap-2 mt-6"
                >
                  <Download className="w-5 h-5" />
                  Download QR Code
                </button>
              </>
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📱</div>
                <p className="text-base-content/60">
                  Enter content and click Generate to create your QR code
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <TipJar />
      </div>
    </div>
  )
}

