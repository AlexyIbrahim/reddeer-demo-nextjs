'use client'
import { Plus, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import TipJar from '../TipJar'

interface TimeZone {
  id: string
  zone: string
  label: string
}

export default function TimeZoneConverter() {
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [timeZones, setTimeZones] = useState<TimeZone[]>([
    { id: '1', zone: 'America/New_York', label: 'New York (EST/EDT)' },
    { id: '2', zone: 'Europe/London', label: 'London (GMT/BST)' },
    { id: '3', zone: 'Asia/Tokyo', label: 'Tokyo (JST)' }
  ])

  const commonZones = [
    { zone: 'America/New_York', label: 'New York (EST/EDT)' },
    { zone: 'America/Los_Angeles', label: 'Los Angeles (PST/PDT)' },
    { zone: 'America/Chicago', label: 'Chicago (CST/CDT)' },
    { zone: 'Europe/London', label: 'London (GMT/BST)' },
    { zone: 'Europe/Paris', label: 'Paris (CET/CEST)' },
    { zone: 'Asia/Dubai', label: 'Dubai (GST)' },
    { zone: 'Asia/Tokyo', label: 'Tokyo (JST)' },
    { zone: 'Asia/Shanghai', label: 'Shanghai (CST)' },
    { zone: 'Asia/Singapore', label: 'Singapore (SGT)' },
    { zone: 'Australia/Sydney', label: 'Sydney (AEDT/AEST)' },
    { zone: 'Pacific/Auckland', label: 'Auckland (NZDT/NZST)' },
    { zone: 'UTC', label: 'UTC (Coordinated Universal Time)' }
  ]

  useEffect(() => {
    const now = new Date()
    setSelectedDate(now.toISOString().split('T')[0])
    setSelectedTime(now.toTimeString().slice(0, 5))
  }, [])

  const addTimeZone = (zone: string, label: string) => {
    if (!timeZones.find(tz => tz.zone === zone)) {
      setTimeZones([...timeZones, { id: Date.now().toString(), zone, label }])
    }
  }

  const removeTimeZone = (id: string) => {
    if (timeZones.length > 1) {
      setTimeZones(timeZones.filter(tz => tz.id !== id))
    }
  }

  const getConvertedTime = (zone: string) => {
    if (!selectedDate || !selectedTime) return '--:--'
    
    try {
      const dateTime = new Date(`${selectedDate}T${selectedTime}`)
      return dateTime.toLocaleTimeString('en-US', {
        timeZone: zone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      })
    } catch {
      return '--:--'
    }
  }

  const getFormattedDate = (zone: string) => {
    if (!selectedDate || !selectedTime) return ''
    
    try {
      const dateTime = new Date(`${selectedDate}T${selectedTime}`)
      return dateTime.toLocaleDateString('en-US', {
        timeZone: zone,
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    } catch {
      return ''
    }
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Source Time</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Date</span>
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="input input-bordered"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Time</span>
              </label>
              <input
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="input input-bordered"
              />
            </div>
          </div>

          <button
            onClick={() => {
              const now = new Date()
              setSelectedDate(now.toISOString().split('T')[0])
              setSelectedTime(now.toTimeString().slice(0, 5))
            }}
            className="btn btn-outline btn-sm mt-2"
          >
            Use Current Time
          </button>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Time Zones</h3>
          
          <div className="space-y-3">
            {timeZones.map((tz) => (
              <div key={tz.id} className="card bg-base-100 shadow">
                <div className="card-body p-4">
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <div className="font-semibold text-base-content">{tz.label}</div>
                      <div className="text-sm text-base-content/60">{getFormattedDate(tz.zone)}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-3xl font-bold text-primary">{getConvertedTime(tz.zone)}</div>
                      {timeZones.length > 1 && (
                        <button
                          onClick={() => removeTimeZone(tz.id)}
                          className="btn btn-ghost btn-sm btn-circle text-error"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Add Time Zone</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {commonZones.map((zone) => (
              <button
                key={zone.zone}
                onClick={() => addTimeZone(zone.zone, zone.label)}
                className="btn btn-outline btn-sm gap-1 justify-start"
                disabled={timeZones.some(tz => tz.zone === zone.zone)}
              >
                <Plus className="w-3 h-3" />
                {zone.label.split('(')[0].trim()}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Tips</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Perfect for scheduling international meetings</li>
            <li>• Accounts for daylight saving time automatically</li>
            <li>• Add multiple zones to compare times</li>
            <li>• Times update as you change the source time</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}

