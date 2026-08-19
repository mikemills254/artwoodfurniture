'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { catalogue, catalogueCategories } from '@/lib/catalogue-data'

export default function CataloguePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All pieces')
  const filtered = activeCategory === 'All pieces' ? catalogue : catalogue.filter((item) => item.category === activeCategory)

  return (
    <main className="catalogue-page">
      <header className="site-header catalogue-header">
        <a href="/" className="wordmark" aria-label="Artwood Furniture home"><img src="/logo.jpg" alt="Artwood Furniture" className="wordmark-logo" /></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="/">The home</a><a href="#catalogue">The catalogue</a><a href="/#materials">Materials</a><a href="/#visit">Visit us</a>
        </nav>
        <a className="header-cta" href="https://wa.me/254791924552" target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="catalogue-hero" id="catalogue"><div><p className="section-label">The full collection / Nairobi</p><h1>Pieces to live<br /><em>with.</em></h1></div><div><p>Explore the complete Artwood catalogue. Use these pieces as a starting point, then make them yours with the right wood, dimensions, and finish.</p><span className="catalogue-count">{catalogue.length} directions / made to order</span></div></section>

      <section className="catalogue-content"><div className="catalogue-toolbar"><div className="tabs" role="tablist" aria-label="Catalogue categories">{catalogueCategories.map((category) => <button key={category} role="tab" aria-selected={activeCategory === category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}>{category}</button>)}</div><p>{filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'} showing</p></div><div className="catalogue-grid">{filtered.map((item, index) => <article className={`catalogue-card catalogue-card-${index + 1}`} key={item.name}><div className="catalogue-image"><img src={item.image} alt={item.name} loading="lazy" /><span className="catalogue-index">{String(index + 1).padStart(2, '0')}</span><a className="catalogue-enquire" href={`https://wa.me/254791924552?text=${encodeURIComponent(`Hello Artwood, I would like to enquire about ${item.name}.`)}`} target="_blank" rel="noreferrer">Enquire <ArrowUpRight size={15} /></a></div><div className="catalogue-meta"><div><p>{item.category} / {item.detail}</p><h2>{item.name}</h2><span>{item.note}</span></div><strong>{item.price}</strong></div></article>)}</div></section>

      <section className="catalogue-cta"><p className="section-label">Nothing off the shelf</p><h2>See something close?<br /><em>Let&apos;s make it yours.</em></h2><a className="button button-lime" href="https://wa.me/254791924552" target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={17} /></a></section>

      <footer className="footer"><div className="footer-top"><a href="/" className="wordmark" aria-label="Artwood Furniture home"><img src="/logo.jpg" alt="Artwood Furniture" className="wordmark-logo" /></a><p>Real wood. Real communication.<br />Furniture made around your life.</p><div className="footer-links"><a href="https://www.instagram.com/artwoodfurniture.ke" target="_blank" rel="noreferrer">Instagram / @artwoodfurniture.ke</a><a href="https://www.tiktok.com/@artwoodfurniture.kenya" target="_blank" rel="noreferrer">TikTok / @artwoodfurniture.kenya</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Artwood Furniture</span><span>Handcrafted in Nairobi, Kenya</span><a href="#catalogue">Back to top ↑</a></div></footer>
    </main>
  )
}
