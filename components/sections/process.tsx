import { ArrowUpRight } from 'lucide-react'

const steps = [
  { number: '01', title: 'Enquire', description: 'Share your idea, dimensions, inspiration, and budget over WhatsApp or in the workshop.' },
  { number: '02', title: 'Confirm', description: 'We refine the design, choose the right solid wood, and give you a clear quote.' },
  { number: '03', title: 'Build', description: 'Your piece takes shape in our Nairobi workshop. Expect progress photos, not radio silence.' },
  { number: '04', title: 'Deliver', description: 'In around 14 working days, we deliver within Nairobi. Countrywide delivery is available too.' },
]

export function Process() {
  return (
    <section className="process section-pad" id="process">
      <div className="process-intro">
        <p className="section-label">A clear process</p>
        <h2>From first sketch<br /><em>to your front door.</em></h2>
        <p>Custom should not mean uncertain. We keep you close to the build, with clear next steps and progress updates along the way.</p>
        <a className="button button-dark" href="https://wa.me/254791924552" target="_blank" rel="noreferrer">Tell us what you need <ArrowUpRight size={17} /></a>
      </div>
      <div className="steps">
        {steps.map((step) => (
          <div key={step.number}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
