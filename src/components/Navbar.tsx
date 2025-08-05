import React from 'react'
import { ModeToggle } from './mode-toggle'
import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="container flex items-center gap-4 py-4">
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
