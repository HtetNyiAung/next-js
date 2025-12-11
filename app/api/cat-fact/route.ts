import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const res = await fetch('https://catfact.ninja/fact', {
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!res.ok) {
      console.error('Cat fact API error:', res.status, res.statusText)
      return NextResponse.json(
        { error: `Failed to fetch cat fact: ${res.status} ${res.statusText}` },
        { status: res.status }
      )
    }
    
    const data = await res.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Cat fact API catch error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json(
      { error: `Failed to fetch cat fact: ${errorMessage}` },
      { status: 500 }
    )
  }
}

