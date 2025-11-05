'use client'
import { FileText } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function WordCounter() {
  const [text, setText] = useState('')

  const getStats = () => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0
    const characters = text.length
    const charactersNoSpaces = text.replace(/\s/g, '').length
    const sentences = text.trim() ? text.split(/[.!?]+/).filter(s => s.trim()).length : 0
    const paragraphs = text.trim() ? text.split(/\n\n+/).filter(p => p.trim()).length : 0
    const readingTime = Math.ceil(words / 200)
    
    const wordFrequency: Record<string, number> = {}
    text.toLowerCase().match(/\b\w+\b/g)?.forEach(word => {
      wordFrequency[word] = (wordFrequency[word] || 0) + 1
    })
    
    const topWords = Object.entries(wordFrequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)

    return {
      words,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      readingTime,
      topWords
    }
  }

  const stats = getStats()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Enter or Paste Text</h3>
            
            <div className="form-control">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="textarea textarea-bordered h-96"
                placeholder="Start typing or paste your text here..."
              />
            </div>
          </div>
        </div>

        {stats.topWords.length > 0 && (
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Top 10 Keywords</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {stats.topWords.map(([word, count]) => (
                  <div key={word} className="stat bg-base-100 rounded-lg p-3">
                    <div className="stat-title text-xs">{word}</div>
                    <div className="stat-value text-lg text-primary">{count}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg sticky top-4">
          <div className="card-body">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-bold">Statistics</h3>
            </div>

            <div className="space-y-4">
              <div className="stat bg-base-100 rounded-lg">
                <div className="stat-title">Words</div>
                <div className="stat-value text-primary">{stats.words.toLocaleString()}</div>
              </div>

              <div className="stat bg-base-100 rounded-lg">
                <div className="stat-title">Characters</div>
                <div className="stat-value text-secondary">{stats.characters.toLocaleString()}</div>
                <div className="stat-desc">{stats.charactersNoSpaces.toLocaleString()} without spaces</div>
              </div>

              <div className="stat bg-base-100 rounded-lg">
                <div className="stat-title">Sentences</div>
                <div className="stat-value text-accent">{stats.sentences.toLocaleString()}</div>
              </div>

              <div className="stat bg-base-100 rounded-lg">
                <div className="stat-title">Paragraphs</div>
                <div className="stat-value text-info">{stats.paragraphs.toLocaleString()}</div>
              </div>

              <div className="stat bg-base-100 rounded-lg">
                <div className="stat-title">Reading Time</div>
                <div className="stat-value text-success">{stats.readingTime}</div>
                <div className="stat-desc">minutes (avg. 200 wpm)</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <h3 className="text-lg font-bold mb-2">Use Cases</h3>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Check word count for articles/essays</li>
              <li>• Analyze content for SEO</li>
              <li>• Track writing progress</li>
              <li>• Estimate reading time for blog posts</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="lg:col-span-3">
        <TipJar />
      </div>
    </div>
  )
}

