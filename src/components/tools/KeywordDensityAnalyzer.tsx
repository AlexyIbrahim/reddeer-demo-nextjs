'use client'
import { Search } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

interface KeywordData {
  word: string
  count: number
  density: number
}

export default function KeywordDensityAnalyzer() {
  const [text, setText] = useState('')
  const [keywords, setKeywords] = useState<KeywordData[]>([])
  const [analyzed, setAnalyzed] = useState(false)
  const [minWordLength, setMinWordLength] = useState(3)

  const analyzeKeywords = () => {
    if (!text.trim()) return

    const words = text
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length >= minWordLength)

    const stopWords = new Set([
      'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i',
      'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
      'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
      'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what'
    ])

    const wordCount: { [key: string]: number } = {}
    words.forEach(word => {
      if (!stopWords.has(word)) {
        wordCount[word] = (wordCount[word] || 0) + 1
      }
    })

    const totalWords = words.length
    const keywordData: KeywordData[] = Object.entries(wordCount)
      .map(([word, count]) => ({
        word,
        count,
        density: (count / totalWords) * 100
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 50)

    setKeywords(keywordData)
    setAnalyzed(true)
  }

  const totalWords = text.trim().split(/\s+/).filter(w => w.length > 0).length
  const totalChars = text.length

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Paste Your Content</h3>
          
          <div className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Minimum Word Length</span>
              </label>
              <input
                type="number"
                value={minWordLength}
                onChange={(e) => setMinWordLength(parseInt(e.target.value) || 3)}
                className="input input-bordered w-32"
                min="2"
                max="10"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Text Content *</span>
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="textarea textarea-bordered h-48"
                placeholder="Paste your article, blog post, or any text content here..."
              />
              <label className="label">
                <span className="label-text-alt">{totalWords} words • {totalChars} characters</span>
              </label>
            </div>

            <button
              onClick={analyzeKeywords}
              className="btn btn-primary gap-2"
              disabled={!text.trim()}
            >
              <Search className="w-5 h-5" />
              Analyze Keywords
            </button>
          </div>
        </div>
      </div>

      {analyzed && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="stat bg-base-200 dark:bg-base-300 rounded-lg shadow">
              <div className="stat-title">Total Words</div>
              <div className="stat-value text-primary">{totalWords}</div>
            </div>
            <div className="stat bg-base-200 dark:bg-base-300 rounded-lg shadow">
              <div className="stat-title">Unique Keywords</div>
              <div className="stat-value text-secondary">{keywords.length}</div>
            </div>
            <div className="stat bg-base-200 dark:bg-base-300 rounded-lg shadow">
              <div className="stat-title">Characters</div>
              <div className="stat-value text-accent">{totalChars}</div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Keyword Density (Top 50)</h3>
              
              {keywords.length === 0 ? (
                <p className="text-base-content/60">No keywords found</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="table table-zebra">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Keyword</th>
                        <th>Count</th>
                        <th>Density</th>
                      </tr>
                    </thead>
                    <tbody>
                      {keywords.map((keyword, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td className="font-semibold">{keyword.word}</td>
                          <td>{keyword.count}</td>
                          <td>
                            <div className="flex items-center gap-2">
                              <progress 
                                className="progress progress-primary w-20" 
                                value={keyword.density} 
                                max="10"
                              />
                              <span className="text-sm">{keyword.density.toFixed(2)}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <TipJar />
    </div>
  )
}



