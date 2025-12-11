import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Fetch 3 random dog images
    const promises = [
      fetch('https://dog.ceo/api/breeds/image/random', {
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      fetch('https://dog.ceo/api/breeds/image/random', {
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      fetch('https://dog.ceo/api/breeds/image/random', {
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    ]
    
    const responses = await Promise.all(promises)
    
    // Check if all responses are ok
    for (const res of responses) {
      if (!res.ok) {
        console.error('Dogs API error:', res.status, res.statusText)
        return NextResponse.json(
          { error: `Failed to fetch dog images: ${res.status} ${res.statusText}` },
          { status: res.status }
        )
      }
    }
    
    const results = await Promise.all(
      responses.map(res => res.json())
    )
    
    const images = results.map(result => result.message)
    return NextResponse.json({ images })
  } catch (error) {
    console.error('Dogs API catch error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json(
      { error: `Failed to fetch dog images: ${errorMessage}` },
      { status: 500 }
    )
  }
}

