'use client'

import { useEffect, useState } from 'react'

interface Post {
  id: number
  title: string
  body: string
  userId: number
}

export default function PostsSection() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPosts = async () => {
    try {
      setError(null)
      // Use Next.js API route to avoid CORS issues
      const res = await fetch('/api/posts')
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.error || `Failed to fetch posts: ${res.status} ${res.statusText}`)
      }
      
      const data = await res.json()
      setPosts(data)
      setLoading(false)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch posts. Please check your internet connection.'
      setError(errorMessage)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  const retry = async () => {
    setLoading(true)
    fetchPosts()
  }

  if (loading) return <div className="section"><div className="loading">Loading posts...</div></div>
  if (error) return (
    <div className="section">
      <div className="error">Error: {error}</div>
      <button onClick={retry} className="button" style={{ marginTop: '1rem' }}>🔄 Retry</button>
    </div>
  )

  return (
    <section className="section">
      <h2>📝 Sample Posts (JSONPlaceholder API)</h2>
      <div className="grid">
        {posts.map((post) => (
          <div key={post.id} className="card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

