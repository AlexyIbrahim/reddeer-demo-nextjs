'use client'
import { Check, Copy, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function LoremIpsumGenerator() {
  const [text, setText] = useState('')
  const [options, setOptions] = useState({
    type: 'paragraphs' as 'paragraphs' | 'words' | 'sentences',
    count: 3,
    startWithLorem: true
  })
  const [copied, setCopied] = useState(false)

  const words = ['lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate', 'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum']

  const generateWords = (count: number) => {
    const result = []
    for (let i = 0; i < count; i++) {
      result.push(words[Math.floor(Math.random() * words.length)])
    }
    return result
  }

  const generateSentence = () => {
    const wordCount = Math.floor(Math.random() * 10) + 5
    const sentence = generateWords(wordCount)
    sentence[0] = sentence[0].charAt(0).toUpperCase() + sentence[0].slice(1)
    return sentence.join(' ') + '.'
  }

  const generateParagraph = () => {
    const sentenceCount = Math.floor(Math.random() * 4) + 3
    const sentences = []
    for (let i = 0; i < sentenceCount; i++) {
      sentences.push(generateSentence())
    }
    return sentences.join(' ')
  }

  const generate = () => {
    let result = ''
    
    if (options.type === 'words') {
      const wordList = generateWords(options.count)
      if (options.startWithLorem && wordList.length > 0) {
        wordList[0] = 'Lorem'
      }
      result = wordList.join(' ')
    } else if (options.type === 'sentences') {
      const sentences = []
      for (let i = 0; i < options.count; i++) {
        sentences.push(generateSentence())
      }
      if (options.startWithLorem && sentences.length > 0) {
        sentences[0] = 'Lorem ipsum ' + sentences[0]
      }
      result = sentences.join(' ')
    } else {
      const paragraphs = []
      for (let i = 0; i < options.count; i++) {
        paragraphs.push(generateParagraph())
      }
      if (options.startWithLorem && paragraphs.length > 0) {
        paragraphs[0] = 'Lorem ipsum dolor sit amet, ' + paragraphs[0]
      }
      result = paragraphs.join('\n\n')
    }
    
    setText(result)
  }

  const copyText = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Generator Options</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Type</span>
              </label>
              <select
                value={options.type}
                onChange={(e) => setOptions({ ...options, type: e.target.value as 'paragraphs' | 'sentences' | 'words' })}
                className="select select-bordered"
              >
                <option value="paragraphs">Paragraphs</option>
                <option value="sentences">Sentences</option>
                <option value="words">Words</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Count</span>
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max={options.type === 'paragraphs' ? 10 : options.type === 'sentences' ? 50 : 500}
                  value={options.count}
                  onChange={(e) => setOptions({ ...options, count: parseInt(e.target.value) })}
                  className="range range-primary flex-1"
                />
                <div className="badge badge-lg badge-primary font-bold">{options.count}</div>
              </div>
            </div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text font-semibold">Start with &quot;Lorem ipsum&quot;</span>
                <input
                  type="checkbox"
                  checked={options.startWithLorem}
                  onChange={(e) => setOptions({ ...options, startWithLorem: e.target.checked })}
                  className="checkbox checkbox-primary"
                />
              </label>
            </div>

            <button
              onClick={generate}
              className="btn btn-primary btn-block gap-2 mt-4"
            >
              <RefreshCw className="w-5 h-5" />
              Generate Lorem Ipsum
            </button>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => { setOptions({ type: 'paragraphs', count: 3, startWithLorem: true }); setTimeout(generate, 0) }}
                className="btn btn-outline btn-sm"
              >
                3 Paragraphs
              </button>
              <button
                onClick={() => { setOptions({ type: 'paragraphs', count: 5, startWithLorem: true }); setTimeout(generate, 0) }}
                className="btn btn-outline btn-sm"
              >
                5 Paragraphs
              </button>
              <button
                onClick={() => { setOptions({ type: 'sentences', count: 10, startWithLorem: true }); setTimeout(generate, 0) }}
                className="btn btn-outline btn-sm"
              >
                10 Sentences
              </button>
              <button
                onClick={() => { setOptions({ type: 'words', count: 50, startWithLorem: true }); setTimeout(generate, 0) }}
                className="btn btn-outline btn-sm"
              >
                50 Words
              </button>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <h3 className="text-lg font-bold mb-2">What is Lorem Ipsum?</h3>
            <p className="text-sm opacity-90">
              Lorem Ipsum is placeholder text used in design and publishing. 
              It approximates the visual form of text without the distraction of meaningful content, 
              helping designers focus on layout and design.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Generated Text</h3>
              <button
                onClick={copyText}
                className="btn btn-primary btn-sm gap-2"
                disabled={!text}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {text ? (
              <div className="bg-base-100 rounded-lg p-4 max-h-96 overflow-y-auto">
                <p className="text-sm whitespace-pre-wrap">{text}</p>
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📝</div>
                <p className="text-base-content/60">
                  Click Generate to create Lorem Ipsum text
                </p>
              </div>
            )}

            {text && (
              <div className="stats stats-horizontal shadow mt-4 w-full">
                <div className="stat">
                  <div className="stat-title">Words</div>
                  <div className="stat-value text-2xl">{text.split(/\s+/).length}</div>
                </div>
                <div className="stat">
                  <div className="stat-title">Characters</div>
                  <div className="stat-value text-2xl">{text.length}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        <TipJar />
      </div>
    </div>
  )
}

