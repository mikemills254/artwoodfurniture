import { ArrowUpRight } from 'lucide-react'
import { catalogueImages } from '@/lib/catalogue-data'

const materials = [
  {
    number: '01',
    name: 'Meru Oak',
    tint: '#c2aa78',
    description: 'Quiet grain, remarkable strength, a pale warmth that settles beautifully into a room.',
    piece: { name: 'The Karen Lounge Chair', detail: 'Natural cane, hand-woven', image: catalogueImages.chair },
  },
  {
    number: '02',
    name: 'Mahogany',
    tint: '#8e3d23',
    description: 'Deep, burnished colour and a fine grain for pieces with a little more presence.',
    piece: { name: 'The Kilimani Sideboard', detail: 'Soft-close doors', image: catalogueImages.sideboard },
  },
  {
    number: '03',
    name: 'Mango wood',
    tint: '#c77f3d',
    description: 'Character in every board. Warm, expressive, and full of natural variation.',
    piece: { name: 'The Ngong Work Table', detail: '140cm, waxed finish', image: catalogueImages.desk },
  },
  {
    number: '04',
    name: 'Muringa wood',
    tint: '#8b9271',
    description: 'Light, durable, and locally rooted — a beautiful choice for modern homes.',
    piece: { name: 'The Westlands Shelf', detail: 'Modular, open storage', image: catalogueImages.shelf },
  },
]

export function Materials() {
  return (
    <section className="materials section-pad" id="materials">
      <div className="section-heading">
        <div>
          <p className="section-label">The material matters</p>
          <h2>Four woods.<br /><em>One honest promise.</em></h2>
        </div>
        <p className="heading-note">Every piece starts with solid wood chosen for its grain, strength, and the way it will age. Hover a wood to see what it becomes.</p>
      </div>
      <div className="material-showcase">
        {materials.map((material) => (
          <a className="material-card" href="/catalogue" key={material.name}>
            <img src={material.piece.image} alt={material.piece.name} loading="lazy" />
            <div className="material-card-face" style={{ background: material.tint }}>
              <span>{material.number}</span>
              <div>
                <h3>{material.name}</h3>
                <p>{material.description}</p>
              </div>
              <i>Hover to see it made</i>
            </div>
            <div className="material-card-reveal">
              <span>Made in {material.name}</span>
              <strong>{material.piece.name}</strong>
              <em>{material.piece.detail} <ArrowUpRight size={13} /></em>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
