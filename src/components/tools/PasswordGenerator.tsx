'use client'
import { Check, Copy, RefreshCw } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import TipJar from '../TipJar'

export default function PasswordGenerator() {
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)
  const [options, setOptions] = useState({
    length: 16,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeSimilar: false,
    speakable: false
  })

  const generatePassword = useCallback(() => {
    let charset = ''
    const similarChars = 'il1Lo0O'
    
    if (options.speakable) {
      const consonants = 'bcdfghjklmnpqrstvwxyz'
      const vowels = 'aeiou'
      const numbers = '23456789'
      let generated = ''
      
      for (let i = 0; i < options.length; i++) {
        if (i % 3 === 0 && options.numbers && Math.random() > 0.7) {
          generated += numbers.charAt(Math.floor(Math.random() * numbers.length))
        } else if (i % 2 === 0) {
          generated += consonants.charAt(Math.floor(Math.random() * consonants.length))
        } else {
          generated += vowels.charAt(Math.floor(Math.random() * vowels.length))
        }
      }
      
      if (options.uppercase) {
        generated = generated.split('').map((char, idx) => 
          idx % 4 === 0 ? char.toUpperCase() : char
        ).join('')
      }
      
      setPassword(generated.slice(0, options.length))
      return
    }
    
    if (options.lowercase) charset += 'abcdefghijklmnopqrstuvwxyz'
    if (options.uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (options.numbers) charset += '0123456789'
    if (options.symbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?'
    
    if (options.excludeSimilar) {
      charset = charset.split('').filter(char => !similarChars.includes(char)).join('')
    }
    
    if (charset === '') {
      setPassword('')
      return
    }
    
    let generated = ''
    const array = new Uint32Array(options.length)
    crypto.getRandomValues(array)
    
    for (let i = 0; i < options.length; i++) {
      generated += charset[array[i] % charset.length]
    }
    
    setPassword(generated)
  }, [options])

  const copyToClipboard = async () => {
    if (password) {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const getStrengthInfo = () => {
    if (!password) return { label: 'No Password', color: 'bg-gray-300', width: '0%' }
    
    let strength = 0
    if (password.length >= 8) strength++
    if (password.length >= 12) strength++
    if (password.length >= 16) strength++
    if (/[a-z]/.test(password)) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^a-zA-Z0-9]/.test(password)) strength++
    
    if (strength <= 2) return { label: 'Weak', color: 'bg-error', width: '25%' }
    if (strength <= 4) return { label: 'Fair', color: 'bg-warning', width: '50%' }
    if (strength <= 6) return { label: 'Good', color: 'bg-info', width: '75%' }
    return { label: 'Strong', color: 'bg-success', width: '100%' }
  }

  const strength = getStrengthInfo()

  useEffect(() => {
    generatePassword()
  }, [generatePassword])

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Generated Password</h3>
          
          <div className="form-control">
            <div className="relative">
              <input
                type="text"
                value={password}
                readOnly
                className="input input-bordered w-full pr-24 font-mono text-lg"
                placeholder="Click generate to create password"
              />
              <button
                onClick={copyToClipboard}
                className="btn btn-sm btn-ghost absolute right-12 top-1/2 -translate-y-1/2"
                disabled={!password}
              >
                {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
              </button>
              <button
                onClick={generatePassword}
                className="btn btn-sm btn-primary absolute right-1 top-1/2 -translate-y-1/2"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {password && (
            <div className="mt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold">Password Strength:</span>
                <span className={`text-sm font-bold ${
                  strength.color === 'bg-error' ? 'text-error' :
                  strength.color === 'bg-warning' ? 'text-warning' :
                  strength.color === 'bg-info' ? 'text-info' : 'text-success'
                }`}>
                  {strength.label}
                </span>
              </div>
              <div className="w-full bg-base-300 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${strength.color}`}
                  style={{ width: strength.width }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Password Length</h3>
          
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="4"
              max="64"
              value={options.length}
              onChange={(e) => setOptions({ ...options, length: parseInt(e.target.value) })}
              className="range range-primary flex-1"
            />
            <div className="badge badge-lg badge-primary font-bold">{options.length}</div>
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Character Options</h3>
          
          <div className="space-y-3">
            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text font-semibold">Uppercase Letters (A-Z)</span>
                <input
                  type="checkbox"
                  checked={options.uppercase}
                  onChange={(e) => setOptions({ ...options, uppercase: e.target.checked })}
                  className="checkbox checkbox-primary"
                />
              </label>
            </div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text font-semibold">Lowercase Letters (a-z)</span>
                <input
                  type="checkbox"
                  checked={options.lowercase}
                  onChange={(e) => setOptions({ ...options, lowercase: e.target.checked })}
                  className="checkbox checkbox-primary"
                />
              </label>
            </div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text font-semibold">Numbers (0-9)</span>
                <input
                  type="checkbox"
                  checked={options.numbers}
                  onChange={(e) => setOptions({ ...options, numbers: e.target.checked })}
                  className="checkbox checkbox-primary"
                />
              </label>
            </div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text font-semibold">Symbols (!@#$%^&*...)</span>
                <input
                  type="checkbox"
                  checked={options.symbols}
                  onChange={(e) => setOptions({ ...options, symbols: e.target.checked })}
                  className="checkbox checkbox-primary"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Advanced Options</h3>
          
          <div className="space-y-3">
            <div className="form-control">
              <label className="label cursor-pointer">
                <div>
                  <span className="label-text font-semibold">Exclude Similar Characters</span>
                  <p className="text-xs text-base-content/60">Avoid i, l, 1, L, o, 0, O</p>
                </div>
                <input
                  type="checkbox"
                  checked={options.excludeSimilar}
                  onChange={(e) => setOptions({ ...options, excludeSimilar: e.target.checked })}
                  className="checkbox checkbox-primary"
                />
              </label>
            </div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <div>
                  <span className="label-text font-semibold">Speakable Password</span>
                  <p className="text-xs text-base-content/60">Easier to pronounce and remember</p>
                </div>
                <input
                  type="checkbox"
                  checked={options.speakable}
                  onChange={(e) => setOptions({ ...options, speakable: e.target.checked })}
                  className="checkbox checkbox-primary"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Security Tips</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Use at least 12 characters for strong passwords</li>
            <li>• Don&apos;t reuse passwords across different sites</li>
            <li>• Consider using a password manager</li>
            <li>• Enable two-factor authentication when possible</li>
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <TipJar />
      </div>
    </div>
  )
}

