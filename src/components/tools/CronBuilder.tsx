'use client'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function CronBuilder() {
  const [cron, setCron] = useState({
    minute: '*',
    hour: '*',
    dayOfMonth: '*',
    month: '*',
    dayOfWeek: '*'
  })
  const [copied, setCopied] = useState(false)

  const getCronExpression = () => {
    return `${cron.minute} ${cron.hour} ${cron.dayOfMonth} ${cron.month} ${cron.dayOfWeek}`
  }

  const getHumanReadable = () => {
    const parts = []
    
    if (cron.minute === '*') parts.push('every minute')
    else if (cron.minute.includes('/')) parts.push(`every ${cron.minute.split('/')[1]} minutes`)
    else parts.push(`at minute ${cron.minute}`)
    
    if (cron.hour !== '*') {
      if (cron.hour.includes('/')) parts.push(`every ${cron.hour.split('/')[1]} hours`)
      else parts.push(`at ${cron.hour}:00`)
    }
    
    if (cron.dayOfMonth !== '*') parts.push(`on day ${cron.dayOfMonth}`)
    if (cron.month !== '*') parts.push(`in month ${cron.month}`)
    if (cron.dayOfWeek !== '*') {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
      parts.push(`on ${days[parseInt(cron.dayOfWeek)] || cron.dayOfWeek}`)
    }
    
    return parts.join(', ')
  }

  const copyExpression = async () => {
    await navigator.clipboard.writeText(getCronExpression())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const presets = [
    { name: 'Every Minute', cron: { minute: '*', hour: '*', dayOfMonth: '*', month: '*', dayOfWeek: '*' } },
    { name: 'Every Hour', cron: { minute: '0', hour: '*', dayOfMonth: '*', month: '*', dayOfWeek: '*' } },
    { name: 'Daily at Midnight', cron: { minute: '0', hour: '0', dayOfMonth: '*', month: '*', dayOfWeek: '*' } },
    { name: 'Daily at Noon', cron: { minute: '0', hour: '12', dayOfMonth: '*', month: '*', dayOfWeek: '*' } },
    { name: 'Weekly (Monday)', cron: { minute: '0', hour: '0', dayOfMonth: '*', month: '*', dayOfWeek: '1' } },
    { name: 'Monthly (1st)', cron: { minute: '0', hour: '0', dayOfMonth: '1', month: '*', dayOfWeek: '*' } },
    { name: 'Every 5 Minutes', cron: { minute: '*/5', hour: '*', dayOfMonth: '*', month: '*', dayOfWeek: '*' } },
    { name: 'Every 15 Minutes', cron: { minute: '*/15', hour: '*', dayOfMonth: '*', month: '*', dayOfWeek: '*' } },
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body text-center">
          <div className="font-mono text-3xl font-bold mb-2">{getCronExpression()}</div>
          <p className="text-lg opacity-90">{getHumanReadable()}</p>
          <button
            onClick={copyExpression}
            className="btn btn-sm bg-base-100 text-primary hover:bg-base-200 border-0 gap-2 mt-4 mx-auto"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Expression
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Build Expression</h3>
              
              <div className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Minute (0-59)</span>
                  </label>
                  <input
                    type="text"
                    value={cron.minute}
                    onChange={(e) => setCron({ ...cron, minute: e.target.value })}
                    className="input input-bordered font-mono"
                    placeholder="* or 0-59 or */5"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Hour (0-23)</span>
                  </label>
                  <input
                    type="text"
                    value={cron.hour}
                    onChange={(e) => setCron({ ...cron, hour: e.target.value })}
                    className="input input-bordered font-mono"
                    placeholder="* or 0-23"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Day of Month (1-31)</span>
                  </label>
                  <input
                    type="text"
                    value={cron.dayOfMonth}
                    onChange={(e) => setCron({ ...cron, dayOfMonth: e.target.value })}
                    className="input input-bordered font-mono"
                    placeholder="* or 1-31"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Month (1-12)</span>
                  </label>
                  <input
                    type="text"
                    value={cron.month}
                    onChange={(e) => setCron({ ...cron, month: e.target.value })}
                    className="input input-bordered font-mono"
                    placeholder="* or 1-12"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Day of Week (0-6, 0=Sunday)</span>
                  </label>
                  <input
                    type="text"
                    value={cron.dayOfWeek}
                    onChange={(e) => setCron({ ...cron, dayOfWeek: e.target.value })}
                    className="input input-bordered font-mono"
                    placeholder="* or 0-6"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Special Characters</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <code className="badge badge-sm">*</code>
                  <span>Any value</span>
                </div>
                <div className="flex justify-between">
                  <code className="badge badge-sm">,</code>
                  <span>Value list (1,3,5)</span>
                </div>
                <div className="flex justify-between">
                  <code className="badge badge-sm">-</code>
                  <span>Range (1-5)</span>
                </div>
                <div className="flex justify-between">
                  <code className="badge badge-sm">/</code>
                  <span>Step (*/5 = every 5)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Common Presets</h3>
              
              <div className="grid grid-cols-1 gap-2">
                {presets.map((preset, index) => (
                  <button
                    key={index}
                    onClick={() => setCron(preset.cron)}
                    className="btn btn-outline btn-sm justify-between"
                  >
                    <span>{preset.name}</span>
                    <code className="text-xs opacity-70">{Object.values(preset.cron).join(' ')}</code>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
            <div className="card-body">
              <h3 className="text-lg font-bold mb-2">Cron Format</h3>
              <div className="font-mono text-sm mb-4">
                * * * * *<br />
                │ │ │ │ │<br />
                │ │ │ │ └─ Day of Week (0-6)<br />
                │ │ │ └─── Month (1-12)<br />
                │ │ └───── Day of Month (1-31)<br />
                │ └─────── Hour (0-23)<br />
                └───────── Minute (0-59)
              </div>
              <p className="text-sm opacity-90">
                Test your cron expressions at crontab.guru for validation
              </p>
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

