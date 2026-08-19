'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a href="#top" className="wordmark" aria-label="Artwood Furniture home">
        <img src="/logo.jpg" alt="Artwood Furniture" className="wordmark-logo" />
      </a>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        <a href="/catalogue" onClick={() => setMenuOpen(false)}>The catalogue</a>
        <a href="#materials" onClick={() => setMenuOpen(false)}>Materials</a>
        <a href="#process" onClick={() => setMenuOpen(false)}>How it works</a>
        <a href="#visit" onClick={() => setMenuOpen(false)}>Visit us</a>
      </nav>
      <a className="header-cta" href="https://wa.me/254791924552" target="_blank" rel="noreferrer">
        Start a conversation <ArrowUpRight size={16} />
      </a>
      <button
        className="menu-toggle"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  )
}
