'use client'

import { useEffect, useState } from 'react'

export default function DogImageSection() {
  const [dogImages, setDogImages] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDogs = async () => {
    try {
      setError(null)
      // Use Next.js API route to avoid CORS issues
      const res = await fetch('/api/dogs')
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.error || `Failed to fetch dog images: ${res.status} ${res.statusText}`)
      }
      
      const data = await res.json()
      setDogImages(data.images)
      setLoading(false)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch dog images. Please check your internet connection.'
      setError(errorMessage)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDogs()
  }, [])

  const fetchNewDogs = () => {
    setLoading(true)
    fetchDogs()
  }

  if (loading) return <div className="section"><div className="loading">Loading cute dogs...</div></div>
  if (error) return (
    <div className="section">
      <div className="error">Error: {error}</div>
      <button onClick={fetchNewDogs} className="button" style={{ marginTop: '1rem' }}>🔄 Retry</button>
    </div>
  )

  return (
    <section className="section">
      <h2>🐕 Random Dog Images (Dog API)</h2>
      <div className="grid">
        {dogImages.map((image, index) => (
          <div key={index} className="card">
            <img src={image} alt={`Dog ${index + 1}`} className="dog-image" />
          </div>
        ))}
      </div>
      <button onClick={fetchNewDogs} className="button">
        🎲 Get New Dogs
      </button>
    </section>
  )
}

