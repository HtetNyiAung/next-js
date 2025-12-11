'use client'

import { useEffect, useState } from 'react'

interface User {
  name: {
    first: string
    last: string
  }
  email: string
  picture: {
    large: string
  }
  location: {
    city: string
    country: string
  }
}

export default function UsersSection() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchUsers = async () => {
    try {
      setError(null)
      // Use Next.js API route to avoid CORS issues
      const res = await fetch('/api/users')
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.error || `Failed to fetch users: ${res.status} ${res.statusText}`)
      }
      
      const data = await res.json()
      setUsers(data.results)
      setLoading(false)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch users. Please check your internet connection.'
      setError(errorMessage)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const retry = async () => {
    setLoading(true)
    fetchUsers()
  }

  if (loading) return <div className="section"><div className="loading">Loading users...</div></div>
  if (error) return (
    <div className="section">
      <div className="error">Error: {error}</div>
      <button onClick={retry} className="button" style={{ marginTop: '1rem' }}>🔄 Retry</button>
    </div>
  )

  return (
    <section className="section">
      <h2>👥 Random Users (Random User API)</h2>
      <div className="grid">
        {users.map((user, index) => (
          <div key={index} className="card user-card">
            <img
              src={user.picture.large}
              alt={`${user.name.first} ${user.name.last}`}
              className="user-avatar"
            />
            <h3>{user.name.first} {user.name.last}</h3>
            <p>📧 {user.email}</p>
            <p>📍 {user.location.city}, {user.location.country}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

