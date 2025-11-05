'use client'
import { Check, Copy, Download } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function SVGWaveGenerator() {
  const [wave, setWave] = useState({
    type: 'wave1' as 'wave1' | 'wave2' | 'wave3',
    flip: false,
    color: '#3B82F6',
    height: 150,
    width: 1440
  })
  const [copied, setCopied] = useState(false)

  const generateSVG = () => {
    const paths: Record<string, string> = {
      wave1: `M0,${wave.height / 2}L80,${wave.height / 2 - 20}Q120,${wave.height / 2 - 40},160,${wave.height / 2 - 20}T320,${wave.height / 2 - 20}T480,${wave.height / 2 - 20}T640,${wave.height / 2 - 20}T800,${wave.height / 2 - 20}T960,${wave.height / 2 - 20}T1120,${wave.height / 2 - 20}T1280,${wave.height / 2 - 20}T${wave.width},${wave.height / 2}V${wave.height}H0Z`,
      wave2: `M0,${wave.height / 2}Q${wave.width / 4},${wave.height / 4},${wave.width / 2},${wave.height / 2}T${wave.width},${wave.height / 2}V${wave.height}H0Z`,
      wave3: `M0,${wave.height / 3}C${wave.width / 6},${wave.height / 6},${wave.width / 3},${wave.height / 1.5},${wave.width / 2},${wave.height / 3}S${wave.width * 5 / 6},${wave.height / 6},${wave.width},${wave.height / 3}V${wave.height}H0Z`
    }

    return `<svg viewBox="0 0 ${wave.width} ${wave.height}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"${wave.flip ? ' style="transform: scaleY(-1);"' : ''}>
  <path d="${paths[wave.type]}" fill="${wave.color}"/>
</svg>`
  }

  const copySVG = async () => {
    await navigator.clipboard.writeText(generateSVG())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadSVG = () => {
    const blob = new Blob([generateSVG()], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = 'wave.svg'
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Live Preview</h3>
          
          <div className="bg-white rounded-lg overflow-hidden">
            <div dangerouslySetInnerHTML={{ __html: generateSVG() }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Wave Type</h3>
              
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setWave({ ...wave, type: 'wave1' })}
                  className={`btn btn-sm ${wave.type === 'wave1' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Wave 1
                </button>
                <button
                  onClick={() => setWave({ ...wave, type: 'wave2' })}
                  className={`btn btn-sm ${wave.type === 'wave2' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Wave 2
                </button>
                <button
                  onClick={() => setWave({ ...wave, type: 'wave3' })}
                  className={`btn btn-sm ${wave.type === 'wave3' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Wave 3
                </button>
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Customization</h3>
              
              <div className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Color</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={wave.color}
                      onChange={(e) => setWave({ ...wave, color: e.target.value })}
                      className="w-12 h-12 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={wave.color}
                      onChange={(e) => setWave({ ...wave, color: e.target.value })}
                      className="input input-bordered flex-1"
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Height</span>
                    <span className="label-text-alt">{wave.height}px</span>
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="400"
                    value={wave.height}
                    onChange={(e) => setWave({ ...wave, height: parseInt(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text font-semibold">Flip Vertically</span>
                    <input
                      type="checkbox"
                      checked={wave.flip}
                      onChange={(e) => setWave({ ...wave, flip: e.target.checked })}
                      className="checkbox checkbox-primary"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">SVG Code</h3>
                <div className="flex gap-2">
                  <button
                    onClick={copySVG}
                    className="btn btn-sm btn-ghost gap-2"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-success" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    onClick={downloadSVG}
                    className="btn btn-sm btn-ghost gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </div>

              <div className="bg-base-100 rounded-lg p-4">
                <pre className="text-xs font-mono whitespace-pre-wrap overflow-x-auto">{generateSVG()}</pre>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
            <div className="card-body">
              <h3 className="text-lg font-bold mb-2">Usage</h3>
              <ul className="text-sm space-y-1 opacity-90">
                <li>• Perfect for section dividers</li>
              <li>• Use as header or footer backgrounds</li>
              <li>• Responsive by default (preserveAspectRatio=&quot;none&quot;)</li>
              <li>• Flip to use as bottom wave</li>
                <li>• Customize color to match your design</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        <TipJar />
      </div>
    </div>
  )
}

