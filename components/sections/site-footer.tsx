export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="#top" className="wordmark" aria-label="Artwood Furniture home">
          <img src="/logo.jpg" alt="Artwood Furniture" className="wordmark-logo" />
        </a>
        <p>Real wood. Real communication.<br />Furniture made around your life.</p>
        <div className="footer-links">
          <a href="https://www.instagram.com/artwoodfurniture.ke" target="_blank" rel="noreferrer">Instagram / @artwoodfurniture.ke</a>
          <a href="https://www.tiktok.com/@artwoodfurniture.kenya" target="_blank" rel="noreferrer">TikTok / @artwoodfurniture.kenya</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Artwood Furniture</span>
        <span>Handcrafted in Nairobi, Kenya</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
