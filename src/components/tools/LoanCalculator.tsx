'use client'
import { Calculator, Calendar, DollarSign, Percent } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

interface PaymentSchedule {
  month: number
  payment: number
  principal: number
  interest: number
  balance: number
}

export default function LoanCalculator() {
  const [principal, setPrincipal] = useState(200000)
  const [annualRate, setAnnualRate] = useState(5)
  const [years, setYears] = useState(30)
  const [showSchedule, setShowSchedule] = useState(false)

  const monthlyRate = annualRate / 100 / 12
  const numPayments = years * 12

  const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1)
  const totalPayment = monthlyPayment * numPayments
  const totalInterest = totalPayment - principal

  const generateSchedule = (): PaymentSchedule[] => {
    const schedule: PaymentSchedule[] = []
    let balance = principal

    for (let month = 1; month <= numPayments; month++) {
      const interestPayment = balance * monthlyRate
      const principalPayment = monthlyPayment - interestPayment
      balance -= principalPayment

      schedule.push({
        month,
        payment: monthlyPayment,
        principal: principalPayment,
        interest: interestPayment,
        balance: Math.max(0, balance)
      })
    }

    return schedule
  }

  const schedule = generateSchedule()

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Loan Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Loan Amount</span>
              </label>
              <div className="input-group">
                <span className="bg-base-300">
                  <DollarSign className="w-5 h-5" />
                </span>
                <input
                  type="number"
                  value={principal}
                  onChange={(e) => setPrincipal(parseFloat(e.target.value) || 0)}
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Annual Interest Rate (%)</span>
              </label>
              <div className="input-group">
                <span className="bg-base-300">
                  <Percent className="w-5 h-5" />
                </span>
                <input
                  type="number"
                  value={annualRate}
                  onChange={(e) => setAnnualRate(parseFloat(e.target.value) || 0)}
                  className="input input-bordered w-full"
                  min="0"
                  max="30"
                  step="0.1"
                />
              </div>
            </div>

            <div className="form-control md:col-span-2">
              <label className="label">
                <span className="label-text">Loan Term (Years)</span>
              </label>
              <div className="input-group">
                <span className="bg-base-300">
                  <Calendar className="w-5 h-5" />
                </span>
                <input
                  type="number"
                  value={years}
                  onChange={(e) => setYears(parseInt(e.target.value) || 0)}
                  className="input input-bordered w-full"
                  min="1"
                  max="50"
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
              <h3 className="text-sm font-semibold opacity-90">Monthly Payment</h3>
            </div>
            <div className="text-3xl font-bold">${monthlyPayment.toFixed(2)}</div>
          </div>
        </div>

        <div className="card bg-secondary text-secondary-content shadow-lg">
          <div className="card-body">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5" />
              <h3 className="text-sm font-semibold opacity-90">Total Payment</h3>
            </div>
            <div className="text-3xl font-bold">${totalPayment.toFixed(2)}</div>
          </div>
        </div>

        <div className="card bg-accent text-accent-content shadow-lg">
          <div className="card-body">
            <div className="flex items-center gap-2 mb-2">
              <Percent className="w-5 h-5" />
              <h3 className="text-sm font-semibold opacity-90">Total Interest</h3>
            </div>
            <div className="text-3xl font-bold">${totalInterest.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Summary</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-base-content/70">Loan Amount</span>
              <span className="font-semibold">${principal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-base-content/70">Interest Rate</span>
              <span className="font-semibold">{annualRate}% per year</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-base-content/70">Loan Term</span>
              <span className="font-semibold">{years} years ({numPayments} payments)</span>
            </div>
            <div className="divider my-2"></div>
            <div className="flex justify-between items-center text-lg">
              <span className="font-bold">Monthly Payment</span>
              <span className="font-bold text-primary">${monthlyPayment.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-base-content/70">Total of {numPayments} Payments</span>
              <span className="font-semibold">${totalPayment.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-base-content/70">Total Interest</span>
              <span className="font-semibold text-warning">${totalInterest.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Amortization Schedule</h3>
            <button
              onClick={() => setShowSchedule(!showSchedule)}
              className="btn btn-sm btn-ghost"
            >
              {showSchedule ? 'Hide' : 'Show'}
            </button>
          </div>
          
          {showSchedule && (
            <div className="overflow-x-auto max-h-96 overflow-y-auto">
              <table className="table table-zebra table-sm">
                <thead className="sticky top-0 bg-base-200 dark:bg-base-300">
                  <tr>
                    <th>Month</th>
                    <th>Payment</th>
                    <th>Principal</th>
                    <th>Interest</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((row) => (
                    <tr key={row.month}>
                      <td>{row.month}</td>
                      <td>${row.payment.toFixed(2)}</td>
                      <td>${row.principal.toFixed(2)}</td>
                      <td>${row.interest.toFixed(2)}</td>
                      <td>${row.balance.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Tips</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Lower interest rates save significant money over time</li>
            <li>• Shorter loan terms mean less total interest paid</li>
            <li>• Extra principal payments can reduce loan term</li>
            <li>• Consider refinancing if rates drop significantly</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}



