const testimonials = [
  { quote: 'The table is even better than I imagined. They sent photos at every stage, and the finish is beautiful. It feels like it belongs in our home.', author: 'A Nairobi homeowner' },
  { quote: 'I was furnishing remotely and needed someone I could trust. Artwood made the whole process feel transparent from the first call.', author: 'Diaspora client' },
]

export function Testimonials() {
  return (
    <section className="proof section-pad">
      <p className="section-label">Words from the people</p>
      <div className="quote-grid">
        {testimonials.map((testimonial) => (
          <blockquote key={testimonial.author}>
            “{testimonial.quote}”
            <cite>— {testimonial.author}</cite>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
