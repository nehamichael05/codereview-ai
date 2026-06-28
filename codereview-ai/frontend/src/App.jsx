import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import {
  Code2,
  Sparkles,
  Copy,
  Check,
  Loader2,
  ChevronDown,
  Terminal,
  AlertCircle,
  Github
} from 'lucide-react'

const LANGUAGES = [
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C',
  'C#', 'Go', 'Rust', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'SQL', 'HTML/CSS'
]

const SAMPLE_CODE = {
  Python: `def calculate_average(numbers):
    total = 0
    for n in numbers:
        total = total + n
    avg = total / len(numbers)
    return avg

result = calculate_average([10, 20, 30, 40, 50])
print("Average is: " + result)`,
  JavaScript: `function fetchUserData(userId) {
  var data = null;
  fetch('/api/users/' + userId)
    .then(function(response) {
      data = response.json();
    });
  return data;
}

var user = fetchUserData(123);
console.log(user.name);`,
  SQL: `SELECT * FROM users, orders
WHERE users.id = orders.user_id
AND orders.status = 'pending'
ORDER BY orders.created_at`
}

export default function App() {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('Python')
  const [review, setReview] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [langOpen, setLangOpen] = useState(false)

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

  const handleReview = async () => {
    if (!code.trim()) {
      setError('Please paste some code first!')
      return
    }
    setError('')
    setReview('')
    setLoading(true)

    try {
      const res = await fetch(`${API_URL}/review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language })
      })
      if (!res.ok) throw new Error('Review failed. Please try again.')
      const data = await res.json()
      setReview(data.review)
    } catch (err) {
      setError(err.message || 'Something went wrong. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(review)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const loadSample = () => {
    const sample = SAMPLE_CODE[language] || SAMPLE_CODE['Python']
    setCode(sample)
    setReview('')
    setError('')
  }

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3]">

      {/* Top Nav */}
      <nav className="border-b border-[#21262d] bg-[#161b22] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#58a6ff] to-[#a371f7] flex items-center justify-center">
              <Code2 size={16} className="text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight">CodeReview</span>
              <span className="text-[#58a6ff] font-bold text-lg"> AI</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[#8b949e] text-sm">
            <Sparkles size={14} className="text-[#a371f7]" />
            <span>Powered by Claude AI</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="text-center py-12 px-4">
        <div className="inline-flex items-center gap-2 bg-[#161b22] border border-[#21262d] rounded-full px-4 py-1.5 text-xs text-[#8b949e] mb-6">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          AI-Powered Code Review
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Get instant feedback on
          <br />
          <span className="bg-gradient-to-r from-[#58a6ff] to-[#a371f7] bg-clip-text text-transparent">
            your code
          </span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto">
          Paste your code, pick a language, and receive professional-level feedback on bugs, performance, style, and more — in seconds.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* LEFT — Code Input */}
          <div className="flex flex-col gap-4">
            <div className="bg-[#161b22] border border-[#21262d] rounded-xl overflow-hidden">

              {/* Editor Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#21262d] bg-[#0d1117]">
                <div className="flex items-center gap-3">
                  {/* Fake macOS dots */}
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                  </div>
                  <Terminal size={13} className="text-[#8b949e]" />
                  <span className="text-xs text-[#8b949e] font-mono">paste-your-code.{language.toLowerCase()}</span>
                </div>

                {/* Language Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setLangOpen(!langOpen)}
                    className="flex items-center gap-2 bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] rounded-lg px-3 py-1.5 text-xs font-mono text-[#c9d1d9] transition-colors"
                  >
                    {language}
                    <ChevronDown size={12} />
                  </button>
                  {langOpen && (
                    <div className="absolute right-0 top-9 z-50 bg-[#161b22] border border-[#30363d] rounded-xl shadow-xl overflow-hidden w-40 max-h-56 overflow-y-auto">
                      {LANGUAGES.map(lang => (
                        <button
                          key={lang}
                          onClick={() => { setLanguage(lang); setLangOpen(false) }}
                          className={`w-full text-left px-4 py-2 text-xs font-mono hover:bg-[#21262d] transition-colors ${lang === language ? 'text-[#58a6ff] bg-[#21262d]' : 'text-[#c9d1d9]'}`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Textarea */}
              <div className="relative">
                <textarea
                  value={code}
                  onChange={e => { setCode(e.target.value); setError('') }}
                  placeholder={`// Paste your ${language} code here...\n// The AI will review it for bugs, style, performance, and more.`}
                  className="w-full h-80 bg-[#0d1117] text-[#e6edf3] font-mono text-sm px-5 py-4 leading-relaxed placeholder-[#484f58] border-none focus:outline-none"
                  spellCheck={false}
                />
              </div>

              {/* Bottom action bar */}
              <div className="flex items-center justify-between px-4 py-3 border-t border-[#21262d] bg-[#0d1117]">
                <button
                  onClick={loadSample}
                  className="text-xs text-[#8b949e] hover:text-[#58a6ff] transition-colors flex items-center gap-1.5"
                >
                  <Code2 size={12} />
                  Load sample code
                </button>
                <span className="text-xs text-[#484f58] font-mono">{code.length} chars</span>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 bg-[#3d1a1a] border border-[#f85149]/40 rounded-xl px-4 py-3 text-[#f85149] text-sm">
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleReview}
              disabled={loading}
              className="w-full py-4 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2
                bg-gradient-to-r from-[#58a6ff] to-[#a371f7] hover:opacity-90 active:scale-[0.99]
                disabled:opacity-50 disabled:cursor-not-allowed text-white shadow-lg shadow-[#58a6ff]/20"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Reviewing your code...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Review My Code
                </>
              )}
            </button>
          </div>

          {/* RIGHT — Review Output */}
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl overflow-hidden flex flex-col">

            {/* Output Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#21262d] bg-[#0d1117]">
              <div className="flex items-center gap-2 text-xs text-[#8b949e]">
                <Sparkles size={13} className="text-[#a371f7]" />
                <span>AI Review Output</span>
              </div>
              {review && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                >
                  {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              )}
            </div>

            {/* Output Content */}
            <div className="flex-1 p-5 overflow-y-auto min-h-80 max-h-[600px]">
              {loading && (
                <div className="flex flex-col items-center justify-center h-64 gap-4">
                  <div className="w-10 h-10 rounded-full border-2 border-[#58a6ff] border-t-transparent animate-spin"></div>
                  <div className="text-center">
                    <p className="text-[#c9d1d9] text-sm font-medium">Analyzing your code...</p>
                    <p className="text-[#484f58] text-xs mt-1">Claude is reviewing for bugs, style & performance</p>
                  </div>
                </div>
              )}

              {!loading && !review && (
                <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#21262d] flex items-center justify-center">
                    <Code2 size={28} className="text-[#30363d]" />
                  </div>
                  <div>
                    <p className="text-[#484f58] text-sm">Your review will appear here</p>
                    <p className="text-[#30363d] text-xs mt-1">Paste code on the left and click Review</p>
                  </div>
                </div>
              )}

              {!loading && review && (
                <div className="review-content">
                  <ReactMarkdown>{review}</ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {[
            { icon: '🐛', label: 'Bug Detection' },
            { icon: '⚡', label: 'Performance Tips' },
            { icon: '🎨', label: 'Style Review' },
            { icon: '✅', label: 'Best Practices' },
            { icon: '💡', label: 'Smart Suggestions' },
          ].map(f => (
            <div key={f.label} className="flex items-center gap-2 bg-[#161b22] border border-[#21262d] rounded-full px-4 py-2 text-xs text-[#8b949e]">
              <span>{f.icon}</span>
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-6 text-center text-xs text-[#484f58]">
        <p>Built with React + FastAPI + Claude AI</p>
      </footer>
    </div>
  )
}
