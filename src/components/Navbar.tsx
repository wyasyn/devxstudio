import React from 'react'
import { ModeToggle } from './mode-toggle'
import Link from 'next/link'

export default function Navbar() {
  return (
    <header className=" w-[95%] max-w-4xl flex items-center gap-4 py-4 px-6 border justify-between fixed z-50 bg-background/50 backdrop-blur-md shadow-sm rounded-2xl left-1/2 top-4 -translate-x-1/2 lg:top-8">
      <Link href="/" className="text-lg tracking-wider">
        Dev<span className="uppercase text-primary text-2xl">𝕏</span> Studio
      </Link>

      <nav>
        <ul className="flex space-x-4">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li>
            <Link href="/posts">Blog</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
      <ModeToggle />
    </header>
  )
}
