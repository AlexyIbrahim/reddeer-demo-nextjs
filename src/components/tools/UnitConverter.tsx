'use client'
import { RefreshCw } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

type UnitCategory = 'length' | 'weight' | 'temperature' | 'volume'

const units = {
  length: {
    meter: 1,
    kilometer: 0.001,
    centimeter: 100,
    millimeter: 1000,
    mile: 0.000621371,
    yard: 1.09361,
    foot: 3.28084,
    inch: 39.3701
  },
  weight: {
    kilogram: 1,
    gram: 1000,
    milligram: 1000000,
    pound: 2.20462,
    ounce: 35.274,
    ton: 0.001
  },
  volume: {
    liter: 1,
    milliliter: 1000,
    gallon: 0.264172,
    quart: 1.05669,
    pint: 2.11338,
    cup: 4.22675,
    fluid_ounce: 33.814
  }
}

export default function UnitConverter() {
  const [category, setCategory] = useState<UnitCategory>('length')
  const [value, setValue] = useState(1)
  const [fromUnit, setFromUnit] = useState('meter')
  const [toUnit, setToUnit] = useState('foot')

  const convert = () => {
    if (category === 'temperature') return 0
    const categoryUnits = units[category] as Record<string, number>
    const inBase = value / categoryUnits[fromUnit]
    return inBase * categoryUnits[toUnit]
  }

  const convertTemperature = (val: number, from: string, to: string) => {
    let celsius = val
    if (from === 'fahrenheit') celsius = (val - 32) * 5/9
    else if (from === 'kelvin') celsius = val - 273.15

    if (to === 'celsius') return celsius
    else if (to === 'fahrenheit') return celsius * 9/5 + 32
    else return celsius + 273.15
  }

  const result = category === 'temperature' 
    ? convertTemperature(value, fromUnit, toUnit)
    : convert()

  const getUnitList = () => {
    if (category === 'temperature') return ['celsius', 'fahrenheit', 'kelvin']
    return Object.keys(units[category])
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Unit Converter</h3>
          
          <div className="form-control mb-4">
            <label className="label"><span className="label-text">Category</span></label>
            <select value={category} onChange={(e) => { setCategory(e.target.value as UnitCategory); setFromUnit(getUnitList()[0]); setToUnit(getUnitList()[1]) }} className="select select-bordered">
              <option value="length">Length</option>
              <option value="weight">Weight</option>
              <option value="temperature">Temperature</option>
              <option value="volume">Volume</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label"><span className="label-text">From</span></label>
              <input type="number" value={value} onChange={(e) => setValue(parseFloat(e.target.value) || 0)} className="input input-bordered mb-2" />
              <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)} className="select select-bordered">
                {getUnitList().map(unit => (
                  <option key={unit} value={unit}>{unit}</option>
                ))}
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">To</span></label>
              <div className="text-3xl font-bold text-primary mb-2">{result.toFixed(4)}</div>
              <select value={toUnit} onChange={(e) => setToUnit(e.target.value)} className="select select-bordered">
                {getUnitList().map(unit => (
                  <option key={unit} value={unit}>{unit}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-primary text-primary-content shadow-lg">
        <div className="card-body">
          <div className="flex items-center gap-3 mb-2">
            <RefreshCw className="w-6 h-6" />
            <h3 className="text-2xl font-bold">Result</h3>
          </div>
          <div className="text-xl">
            {value} {fromUnit} = <span className="font-bold">{result.toFixed(4)} {toUnit}</span>
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Supported Conversions</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Length: meter, kilometer, mile, foot, inch, etc.</li>
            <li>• Weight: kilogram, gram, pound, ounce, ton</li>
            <li>• Temperature: Celsius, Fahrenheit, Kelvin</li>
            <li>• Volume: liter, gallon, quart, pint, cup</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}

