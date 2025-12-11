# 🚀 Next.js API Sample App

A beginner-friendly Next.js application that demonstrates how to integrate with free public APIs. This project uses **NO API keys** - all APIs are completely free and open!

## 📚 What You'll Learn

This project teaches you the fundamentals of Next.js including:
- **App Router** (Next.js 13+ routing system)
- **Server vs Client Components**
- **React Hooks** (useState, useEffect)
- **API Integration** with fetch
- **TypeScript** basics
- **CSS Styling** in Next.js
- **Component Architecture**

## 🎯 APIs Used

This app demonstrates integration with 4 different free public APIs:

1. **JSONPlaceholder** - Fake REST API for testing
   - Endpoint: `https://jsonplaceholder.typicode.com/posts`
   - Returns: Sample blog posts

2. **Random User API** - Generate random user data
   - Endpoint: `https://randomuser.me/api/`
   - Returns: Random user profiles with photos

3. **Dog API** - Random dog images
   - Endpoint: `https://dog.ceo/api/breeds/image/random`
   - Returns: Random dog images

4. **Cat Facts API** - Random cat facts
   - Endpoint: `https://catfact.ninja/fact`
   - Returns: Random cat facts

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
test-next-js/
├── app/                    # Next.js App Router directory
│   ├── layout.tsx         # Root layout (wraps all pages)
│   ├── page.tsx           # Home page (main page)
│   └── globals.css        # Global styles
├── components/             # React components
│   ├── PostsSection.tsx   # Displays blog posts
│   ├── UsersSection.tsx   # Displays random users
│   ├── DogImageSection.tsx # Displays dog images
│   └── CatFactSection.tsx # Displays cat facts
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── next.config.js         # Next.js configuration
└── README.md              # This file!
```

## 🎓 Next.js Concepts Explained

### 1. **App Router (app/ directory)**

Next.js 13+ introduced the App Router, which uses a file-system based routing system. Files in the `app/` directory automatically become routes:

- `app/page.tsx` → `/` (home page)
- `app/about/page.tsx` → `/about`
- `app/blog/[id]/page.tsx` → `/blog/123` (dynamic route)

### 2. **Layout Component (app/layout.tsx)**

The `layout.tsx` file wraps all pages in your app. It's perfect for:
- Shared HTML structure (`<html>`, `<body>`)
- Global styles
- Navigation bars
- Footer components

**Key Point:** Layouts persist across page navigations, so they don't re-render when you navigate between pages.

### 3. **Server vs Client Components**

By default, all components in Next.js are **Server Components**. They render on the server, which is great for:
- Fetching data
- Accessing backend resources
- Keeping sensitive information secure

To use React features like `useState`, `useEffect`, or event handlers, you need **Client Components**:

```tsx
'use client'  // This directive makes it a Client Component

import { useState } from 'react'

export default function MyComponent() {
  const [count, setCount] = useState(0)
  // ... rest of component
}
```

**In this project:**
- `app/page.tsx` - Server Component (just displays other components)
- `app/layout.tsx` - Server Component (static layout)
- All components in `components/` - Client Components (use hooks and fetch data)

### 4. **Fetching Data**

In Client Components, we use the standard `fetch` API with React hooks:

```tsx
useEffect(() => {
  fetch('https://api.example.com/data')
    .then(res => res.json())
    .then(data => setData(data))
    .catch(err => setError(err.message))
}, [])  // Empty array = run once on mount
```

**Why `useEffect`?**
- Runs after the component renders
- The empty dependency array `[]` means it runs once when the component mounts
- Perfect for fetching data on page load

### 5. **TypeScript in Next.js**

TypeScript helps catch errors before runtime. Notice how we define interfaces:

```tsx
interface Post {
  id: number
  title: string
  body: string
  userId: number
}

const [posts, setPosts] = useState<Post[]>([])
```

This tells TypeScript what shape our data should have, providing autocomplete and type checking.

### 6. **CSS Styling**

Next.js supports multiple ways to style:
- **Global CSS** (`app/globals.css`) - Applied to entire app
- **CSS Modules** - Scoped styles per component
- **Tailwind CSS** - Utility-first CSS framework
- **Styled Components** - CSS-in-JS

This project uses global CSS for simplicity.

### 7. **Component Architecture**

We break the app into reusable components:
- Each section (Posts, Users, Dogs, Cats) is its own component
- Components are self-contained with their own state
- Easy to maintain and test

## 🔍 Code Walkthrough

### Example: PostsSection Component

```tsx
'use client'  // 1. Mark as Client Component

import { useEffect, useState } from 'react'  // 2. Import React hooks

interface Post {  // 3. Define TypeScript interface
  id: number
  title: string
  body: string
}

export default function PostsSection() {
  // 4. State management with useState
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // 5. Fetch data on component mount
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=6')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])  // Empty array = run once

  // 6. Conditional rendering
  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  // 7. Render the data
  return (
    <section>
      {posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </section>
  )
}
```

## 🚀 Next Steps to Learn More

1. **Add a new API section:**
   - Find another free API (e.g., Jokes API, Quotes API)
   - Create a new component following the same pattern

2. **Add routing:**
   - Create `app/about/page.tsx` for an about page
   - Add navigation between pages

3. **Add loading states:**
   - Implement skeleton loaders
   - Add loading animations

4. **Error handling:**
   - Create a reusable error component
   - Add retry functionality

5. **Optimize images:**
   - Use Next.js `Image` component for dog images
   - Learn about image optimization

6. **Add search/filter:**
   - Filter posts by title
   - Search users by name

## 📖 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Free APIs List](https://github.com/public-apis/public-apis)

## 🐛 Troubleshooting

**Issue: Module not found**
- Run `npm install` to install dependencies

**Issue: Port 3000 already in use**
- Next.js will automatically use port 3001, 3002, etc.

**Issue: API requests failing**
- Check your internet connection
- Some APIs have rate limits - wait a moment and try again

**Issue: npm audit shows vulnerabilities**
- You may see 3 high severity vulnerabilities after `npm install`
- These are in **dev dependencies only** (eslint-config-next) and don't affect production
- The vulnerabilities are in the `glob` package used by ESLint, not in your app code
- **For learning purposes, this is safe to ignore**
- To fix (optional): Run `npm audit fix --force` - this will update to Next.js 16 which may have breaking changes

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎉 Happy Learning!

This project is designed to help you understand Next.js fundamentals. Experiment with the code, break things, and learn from it!

**Remember:** The best way to learn is by doing. Try modifying the components, adding new features, and exploring the Next.js documentation.

---

Made with ❤️ for learning Next.js

