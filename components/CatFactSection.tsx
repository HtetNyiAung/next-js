'use client'

import { useEffect, useState } from 'react'

export default function CatFactSection() {
  const [fact, setFact] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchFact = async () => {
    try {
      setLoading(true)
      setError(null)
      // Use Next.js API route to avoid CORS issues
      const res = await fetch('/api/cat-fact')
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.error || `Failed to fetch cat fact: ${res.status} ${res.statusText}`)
      }
      
      const data = await res.json()
      setFact(data.fact)
      setLoading(false)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch cat fact. Please check your internet connection.'
      setError(errorMessage)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFact()
  }, [])

  if (error) return (
    <div className="section">
      <div className="error">Error: {error}</div>
      <button onClick={fetchFact} className="button" style={{ marginTop: '1rem' }}>🔄 Retry</button>
    </div>
  )

  return (
    <section className="section">
      <h2>🐱 Random Cat Fact (Cat Facts API)</h2>
      {loading ? (
        <div className="loading">Loading cat fact...</div>
      ) : (
        <div className="fact-box">
          {fact}
        </div>
      )}
      <button onClick={fetchFact} className="button">
        🔄 Get New Fact
      </button>
    </section>
  )
}

