import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const res = await fetch('https://randomuser.me/api/?results=6', {
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!res.ok) {
      console.error('Users API error:', res.status, res.statusText)
      return NextResponse.json(
        { error: `Failed to fetch users: ${res.status} ${res.statusText}` },
        { status: res.status }
      )
    }
    
    const data = await res.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Users API catch error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json(
      { error: `Failed to fetch users: ${errorMessage}` },
      { status: 500 }
    )
  }
}

