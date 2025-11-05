'use client'
import { Calculator, DollarSign, Users } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function TipCalculator() {
  const [billAmount, setBillAmount] = useState(100)
  const [tipPercentage, setTipPercentage] = useState(15)
  const [numPeople, setNumPeople] = useState(1)

  const tipAmount = (billAmount * tipPercentage) / 100
  const totalAmount = billAmount + tipAmount
  const perPerson = totalAmount / numPeople

  const commonTips = [10, 15, 18, 20, 25]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Bill Details</h3>
          
          <div className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Bill Amount</span>
              </label>
              <div className="input-group">
                <span className="bg-base-300">
                  <DollarSign className="w-5 h-5" />
                </span>
                <input
                  type="number"
                  value={billAmount}
                  onChange={(e) => setBillAmount(parseFloat(e.target.value) || 0)}
                  className="input input-bordered w-full"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Tip Percentage: {tipPercentage}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="50"
                value={tipPercentage}
                onChange={(e) => setTipPercentage(parseInt(e.target.value))}
                className="range range-primary"
              />
              <div className="flex justify-between gap-2 mt-2">
                {commonTips.map((tip) => (
                  <button
                    key={tip}
                    onClick={() => setTipPercentage(tip)}
                    className={`btn btn-xs ${tipPercentage === tip ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    {tip}%
                  </button>
                ))}
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Number of People</span>
              </label>
              <div className="input-group">
                <span className="bg-base-300">
                  <Users className="w-5 h-5" />
                </span>
                <input
                  type="number"
                  value={numPeople}
                  onChange={(e) => setNumPeople(parseInt(e.target.value) || 1)}
                  className="input input-bordered w-full"
                  min="1"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card bg-primary text-primary-content shadow-lg">
          <div className="card-body">
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="w-5 h-5" />
              <h3 className="text-sm font-semibold opacity-90">Tip Amount</h3>
            </div>
            <div className="text-3xl font-bold">${tipAmount.toFixed(2)}</div>
          </div>
        </div>

        <div className="card bg-secondary text-secondary-content shadow-lg">
          <div className="card-body">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5" />
              <h3 className="text-sm font-semibold opacity-90">Total Amount</h3>
            </div>
            <div className="text-3xl font-bold">${totalAmount.toFixed(2)}</div>
          </div>
        </div>

        <div className="card bg-accent text-accent-content shadow-lg">
          <div className="card-body">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5" />
              <h3 className="text-sm font-semibold opacity-90">Per Person</h3>
            </div>
            <div className="text-3xl font-bold">${perPerson.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Breakdown</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-base-content/70">Subtotal</span>
              <span className="font-semibold">${billAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-base-content/70">Tip ({tipPercentage}%)</span>
              <span className="font-semibold">${tipAmount.toFixed(2)}</span>
            </div>
            <div className="divider my-2"></div>
            <div className="flex justify-between items-center text-lg">
              <span className="font-bold">Total</span>
              <span className="font-bold text-primary">${totalAmount.toFixed(2)}</span>
            </div>
            {numPeople > 1 && (
              <>
                <div className="divider my-2"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Split {numPeople} ways</span>
                  <span className="font-semibold text-secondary">${perPerson.toFixed(2)} each</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Tipping Guide</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• 15% - Standard service</li>
            <li>• 18% - Good service</li>
            <li>• 20% - Great service</li>
            <li>• 25%+ - Exceptional service</li>
            <li>• Some countries include service charge in bill</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}



