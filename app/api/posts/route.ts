import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  // Get limit from query parameter, default to 6
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get('limit') || '6', 10)
  try {
    // Add timeout to prevent hanging
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 8000) // 8 second timeout
    
    // JSONPlaceholder doesn't support _limit parameter, so fetch all and take first 6
    const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
      signal: controller.signal,
      cache: 'no-store', // Don't cache to always get fresh data
    })
    
    clearTimeout(timeoutId)
    
    if (!res.ok) {
      console.error('Posts API error:', res.status, res.statusText)
      return NextResponse.json(
        { error: `Failed to fetch posts: ${res.status} ${res.statusText}` },
        { status: res.status }
      )
    }
    
    const data = await res.json()
    // Return only the requested number of posts (default 6)
    return NextResponse.json(data.slice(0, limit), {
      headers: {
        'Content-Type': 'application/json',
      },
    })
  } catch (error) {
    console.error('Posts API catch error:', error)
    let errorMessage = 'Unknown error'
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        errorMessage = 'Request timeout - the API took too long to respond'
      } else {
        errorMessage = error.message
      }
    }
    return NextResponse.json(
      { error: `Failed to fetch posts: ${errorMessage}` },
      { status: 500 }
    )
  }
}

