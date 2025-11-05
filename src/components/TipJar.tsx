'use client'
import { Coffee, Heart } from 'lucide-react'

const PAYMENT_LINKS = {
  3: 'https://buy.stripe.com/00w6oH16IfIB77N7M30co00',
  5: 'https://buy.stripe.com/00w8wPeXy8g90Jp3vN0co01',
  10: 'https://buy.stripe.com/5kQbJ15mYeEx4ZFgiz0co02',
  custom: 'https://buy.stripe.com/14A4gz16I8g92Rx9Ub0co03'
}

const tipOptions = [
  { amount: 3, url: PAYMENT_LINKS[3], label: '$3' },
  { amount: 5, url: PAYMENT_LINKS[5], label: '$5' },
  { amount: 10, url: PAYMENT_LINKS[10], label: '$10' },
]

export default function TipJar() {
  const handleTip = (url: string) => {
    window.location.href = url
  }

  const handleCustomAmount = () => {
    window.location.href = PAYMENT_LINKS.custom
  }

  return (
    <div className="card bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20">
      <div className="card-body p-4 sm:p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Coffee className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-base sm:text-lg text-base-content">Enjoying this tool?</h3>
            <p className="text-xs sm:text-sm text-base-content/60">Support us to keep building free tools!</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {tipOptions.map((option) => (
            <button
              key={option.amount}
              onClick={() => handleTip(option.url)}
              className="btn btn-sm btn-primary gap-2"
            >
              <Heart className="w-3 h-3" />
              {option.label}
            </button>
          ))}
          <button
            onClick={handleCustomAmount}
            className="btn btn-sm btn-outline btn-primary gap-2"
          >
            <Coffee className="w-3 h-3" />
            Custom
          </button>
        </div>

        <p className="text-xs text-base-content/40 mt-2">
          Secure payment via Stripe • No account required
        </p>
      </div>
    </div>
  )
}

