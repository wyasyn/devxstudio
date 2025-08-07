'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ModeToggle } from './mode-toggle'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Menu, ChevronDown } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  // Disable/enable scroll when mobile menu is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const navigationLinks = [
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/posts', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ]

  const services = [
    { href: '/services/web-development', label: 'Web Development' },
    { href: '/services/mobile-apps', label: 'Mobile Apps' },
    { href: '/services/ui-ux-design', label: 'UI/UX Design' },
    { href: '/services/consulting', label: 'Consulting' },
  ]

  const NavLinks = ({ mobile = false }) => (
    <>
      <li>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className={`${
                mobile
                  ? 'text-lg p-0 h-auto justify-start  font-normal hover:bg-transparent'
                  : 'p-0 h-auto font-normal hover:bg-transparent hover:text-primary'
              }`}
            >
              Services
              <ChevronDown className="ml-1 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align={mobile ? 'start' : 'end'}>
            {services.map((service) => (
              <DropdownMenuItem key={service.href} asChild>
                <Link href={service.href} onClick={mobile ? () => setIsOpen(false) : undefined}>
                  {service.label}
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </li>
      {navigationLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={`${
              mobile
                ? 'text-lg py-2 block hover:text-primary  w-fit px-3 transition-colors'
                : 'hover:text-primary transition-colors'
            }`}
            onClick={mobile ? () => setIsOpen(false) : undefined}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </>
  )

  return (
    <header className="w-[95%] max-w-4xl flex items-center justify-between py-2 border-border/30 px-4 lg:px-6 border fixed z-50 bg-card/60 backdrop-blur-md shadow-sm rounded-2xl left-1/2 top-3 -translate-x-1/2 lg:top-5 text-sm">
      {/* Desktop Left Side - Logo */}
      <div className="hidden md:block">
        <Link href="/" className=" tracking-wider">
          Dev<span className="uppercase text-primary">𝕏</span> Studio
        </Link>
      </div>

      {/* Mobile Left Side - Menu Button */}
      <div className="md:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col space-y-4 mt-10 px-8">
              <nav>
                <ul className="space-y-4">
                  <NavLinks mobile={true} />
                </ul>
              </nav>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Mobile Center - Logo */}
      <div className="md:hidden absolute left-1/2 -translate-x-1/2">
        <Link href="/" className=" tracking-wider">
          Dev<span className="uppercase text-primary">𝕏</span> Studio
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:block">
        <ul className="flex space-x-6">
          <NavLinks />
        </ul>
      </nav>

      {/* Mode Toggle */}
      <ModeToggle />
    </header>
  )
}
