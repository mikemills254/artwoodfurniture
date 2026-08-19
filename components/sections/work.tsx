'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { catalogue } from '@/lib/catalogue-data'

const categories = ['All work', 'Dining', 'Bedroom', 'Living', 'Storage', 'Outdoor']
const work = catalogue.slice(0, 4)

export function Work() {
  const [activeCategory, setActiveCategory] = useState('All work')
  const filtered = activeCategory === 'All work' ? work : work.filter((item) => item.category === activeCategory)

  return (
    <section className="work section-pad" id="work">
      <div className="section-heading work-heading">
        <div>
          <p className="section-label">Selected work</p>
          <h2>Made for the<br /><em>way you live.</em></h2>
        </div>
        <div className="heading-side">
          <p className="heading-note">A few directions to get you started. Everything is made to order, so your dimensions, finish, and details are yours to decide.</p>
          <a className="text-link" href="/catalogue">View the full catalogue <ArrowUpRight size={16} /></a>
        </div>
      </div>
      <div className="tabs" role="tablist" aria-label="Furniture categories">
        {categories.map((category) => (
          <button
            key={category}
            role="tab"
            aria-selected={activeCategory === category}
            className={activeCategory === category ? 'active' : ''}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="work-grid">
        {filtered.map((item, index) => (
          <article className={`work-card work-card-${index + 1}`} key={item.name}>
            <div className="work-image">
              <img src={item.image} alt={item.name} loading="lazy" />
              <span className="work-number">0{index + 1}</span>
              <span className="work-view">View piece <ArrowUpRight size={15} /></span>
            </div>
            <div className="work-meta">
              <div>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
              </div>
              <strong>{item.price}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
