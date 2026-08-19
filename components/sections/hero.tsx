import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { siteImages } from '@/lib/site-images'

export function Hero() {
  return (
    <section className="hero" id="top">
      <img className="hero-image" src={siteImages.hero} alt="Warm modern living room with handcrafted wood furniture" />
      <div className="hero-shade" />
      <div className="hero-topline">
        <span>Solid wood / made in Nairobi</span>
        <span>Est. 2018 · Built to be lived with</span>
      </div>
      <div className="hero-copy reveal">
        <p className="eyebrow">Furniture for the long run</p>
        <h1>Make room<br /><em>for good things.</em></h1>
        <p className="hero-lede">
          Handcrafted, made-to-order pieces built from real hardwoods — designed around your room, your rituals, and the life you are making.
        </p>
        <div className="hero-actions">
          <a className="button button-lime" href="#work">Explore the collection <ArrowUpRight size={17} /></a>
          <a className="hero-text-link" href="#process">How it comes together <ChevronDown size={15} /></a>
        </div>
      </div>
      <div className="hero-stamp"><span>01</span><br />A home<br />with character</div>
      <div className="hero-foot">
        <span>Meru Oak · Mahogany · Mango · Muringa</span>
        <span>Scroll to discover <ChevronDown size={15} /></span>
      </div>
    </section>
  )
}
