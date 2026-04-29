'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const path = usePathname()

  const link = (href: string) =>
    `px-4 py-2 rounded ${
      path === href ? 'bg-black text-white' : 'hover:bg-gray-100'
    }`

  return (
    <nav className="flex justify-between p-4 border-b">
      <h1 className="font-bold text-xl">My Blog</h1>
      <div className="flex gap-3">
        <Link href="/" className={link('/')}>Home</Link>
        <Link href="/blogs" className={link('/blogs')}>Blogs</Link>
        <Link href="/about" className={link('/about')}>About</Link>
      </div>
    </nav>
  )
}