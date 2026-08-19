import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react'
import { catalogueImages } from '@/lib/catalogue-data'
import { siteImages } from '@/lib/site-images'

export function Visit() {
  return (
    <section className="visit" id="visit">
      <div className="visit-gallery">
        <div className="visit-main-media">
          <img src={siteImages.workshop} alt="Artisan workshop with woodworking tools and timber" loading="lazy" />
          <span className="media-label">Inside the workshop / 01</span>
        </div>
        <div className="visit-side-media">
          <img src={catalogueImages.dining} alt="Handcrafted dining furniture detail" loading="lazy" />
          <span className="media-label">Made by hand / 02</span>
        </div>
        <div className="visit-video">
          <video autoPlay muted loop playsInline poster={siteImages.wood} aria-label="Close-up video of a craftsperson working with solid wood">
            <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
          </video>
          <span className="video-badge">Made slowly <span>●</span></span>
        </div>
      </div>
      <div className="visit-copy">
        <p className="section-label">Come see for yourself</p>
        <h2>The workshop<br /><em>is part of the story.</em></h2>
        <p>Visit us along Ngong Road and see where your piece will be made. Walk through the timber, meet the hands behind the work, and leave with a clearer idea of what is possible.</p>
        <div className="visit-note">
          <span>01</span>
          <strong>Touch the wood.</strong>
          <p>Photos show the shape. The workshop lets you feel the grain, weight, and finish before you decide.</p>
        </div>
        <div className="contact-details">
          <p><MapPin size={17} /><span>Along Ngong Road, Lenana Stage,<br />Wema Road, opposite Vintage Apartments,<br />Nairobi, Kenya</span></p>
          <p><Clock3 size={17} /><span>Monday–Friday<br />9:00 AM–5:00 PM</span></p>
          <p><Phone size={17} /><a href="tel:+254791924552">+254 791 924552</a></p>
        </div>
        <div className="contact-actions">
          <a className="button button-lime" href="https://maps.google.com/?q=Lenana+Stage+Wema+Road+Nairobi" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={17} /></a>
          <a className="text-link text-link-light" href="https://wa.me/254791924552" target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}
