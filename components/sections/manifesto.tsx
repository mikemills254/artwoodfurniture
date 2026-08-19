import { ArrowUpRight } from 'lucide-react'

export function Manifesto() {
  return (
    <section className="manifesto section-pad">
      <p className="section-label">The Artwood standard</p>
      <div className="manifesto-grid">
        <h2>Not just furniture.<br /><span>A better feeling.</span></h2>
        <div className="manifesto-body">
          <p>There is a particular kind of relief in knowing exactly what you are buying. At Artwood, you can ask which tree your table came from, visit while it is being built, and watch your idea become something solid.</p>
          <p>We work directly with you, not a showroom catalogue. No veneer. No particleboard. No disappearing act after the deposit.</p>
          <a className="text-link" href="#process">See how we work <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}
