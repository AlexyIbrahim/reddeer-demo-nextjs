'use client'
import { TrendingUp } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function ROICalculator() {
  const [data, setData] = useState({
    investment: 10000,
    returns: 15000,
    timeframe: 12
  })

  const calculateROI = () => {
    const roi = ((data.returns - data.investment) / data.investment) * 100
    const profit = data.returns - data.investment
    const annualizedROI = (roi / data.timeframe) * 12
    
    return {
      roi: roi.toFixed(2),
      profit: profit.toFixed(2),
      annualizedROI: annualizedROI.toFixed(2),
      isPositive: profit > 0
    }
  }

  const results = calculateROI()

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Investment Details</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Initial Investment ($)</span>
              </label>
              <input
                type="number"
                value={data.investment}
                onChange={(e) => setData({ ...data, investment: parseFloat(e.target.value) || 0 })}
                className="input input-bordered"
                min="0"
                step="100"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Total Returns ($)</span>
              </label>
              <input
                type="number"
                value={data.returns}
                onChange={(e) => setData({ ...data, returns: parseFloat(e.target.value) || 0 })}
                className="input input-bordered"
                min="0"
                step="100"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Time Period (months)</span>
              </label>
              <input
                type="number"
                value={data.timeframe}
                onChange={(e) => setData({ ...data, timeframe: parseInt(e.target.value) || 1 })}
                className="input input-bordered"
                min="1"
              />
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-8 h-8" />
              <h3 className="text-2xl font-bold">ROI Results</h3>
            </div>

            <div className="space-y-4">
              <div className="stat bg-base-100/20 rounded-lg">
                <div className="stat-title text-primary-content/70">Return on Investment</div>
                <div className={`stat-value ${results.isPositive ? 'text-success' : 'text-error'}`}>
                  {results.isPositive ? '+' : ''}{results.roi}%
                </div>
              </div>

              <div className="stat bg-base-100/20 rounded-lg">
                <div className="stat-title text-primary-content/70">Total Profit/Loss</div>
                <div className={`stat-value text-2xl ${results.isPositive ? 'text-success' : 'text-error'}`}>
                  ${parseFloat(results.profit).toLocaleString()}
                </div>
              </div>

              <div className="stat bg-base-100/20 rounded-lg">
                <div className="stat-title text-primary-content/70">Annualized ROI</div>
                <div className="stat-value text-2xl">
                  {results.annualizedROI}%
                </div>
                <div className="stat-desc text-primary-content/70">Per year estimate</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Visual Breakdown</h3>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold">Investment</span>
                <span className="text-sm">${data.investment.toLocaleString()}</span>
              </div>
              <div className="w-full bg-base-300 rounded-full h-8">
                <div
                  className="bg-error h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ width: '100%' }}
                >
                  Initial Investment
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold">Returns</span>
                <span className="text-sm">${data.returns.toLocaleString()}</span>
              </div>
              <div className="w-full bg-base-300 rounded-full h-8">
                <div
                  className="bg-success h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ width: `${Math.min((data.returns / data.investment) * 100, 200)}%` }}
                >
                  Total Returns
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold">Profit</span>
                <span className={`text-sm font-bold ${results.isPositive ? 'text-success' : 'text-error'}`}>
                  ${parseFloat(results.profit).toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-base-300 rounded-full h-8">
                <div
                  className={`${results.isPositive ? 'bg-success' : 'bg-error'} h-8 rounded-full flex items-center justify-center text-white text-xs font-bold`}
                  style={{ width: `${Math.min(Math.abs((data.returns - data.investment) / data.investment) * 100, 100)}%` }}
                >
                  {results.isPositive ? 'Profit' : 'Loss'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">ROI Formula</h3>
          <div className="bg-base-100/20 rounded-lg p-4 mb-4">
            <code className="text-sm">ROI = ((Returns - Investment) / Investment) × 100%</code>
          </div>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Positive ROI means profitable investment</li>
            <li>• Negative ROI indicates a loss</li>
            <li>• Annualized ROI helps compare different time periods</li>
            <li>• Consider all costs in your investment amount</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}

