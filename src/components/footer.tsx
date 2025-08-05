import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-secondary py-8 text-secondary-foreground">
      <div className="container text-center">
        <p className="text-sm ">© {new Date().getFullYear()} DevX Studio. All rights reserved.</p>
      </div>
    </footer>
  )
}
