import PostsSection from '@/components/PostsSection'
import UsersSection from '@/components/UsersSection'
import DogImageSection from '@/components/DogImageSection'
import CatFactSection from '@/components/CatFactSection'

export default function Home() {
  return (
    <div className="container">
      <header className="header">
        <h1>🚀 Next.js API Sample App</h1>
        <p>Learning Next.js with Free Public APIs</p>
      </header>

      <PostsSection />
      <UsersSection />
      <DogImageSection />
      <CatFactSection />
    </div>
  )
}

