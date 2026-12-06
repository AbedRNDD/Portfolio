import { useEffect, useState } from 'react'
import { Link } from 'react-router'

export default function Footer() {
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setShowButton(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <>
      <button
        type="button"
        aria-label="Naar boven"
        className="back-to-top"
        onClick={scrollToTop}
        style={{
          display: showButton ? 'block' : 'none',
        }}
      >
        <i aria-hidden="true" className="fas fa-arrow-up" />
      </button>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link className="footer-logo" to="/">
              Abed Rahman
            </Link>

            <p>
              HBO-ICT Software Engineering portfolio met
              mijn projecten en leerervaringen.
            </p>
          </div>

          <nav
            aria-label="Footernavigatie"
            className="footer-nav"
          >
            <h2>Pagina's</h2>

            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/projects">Projecten</Link></li>
              <li><Link to="/blogposts">Blog</Link></li>
            </ul>
          </nav>

          <div className="footer-social">
            <h2>Social media</h2>

            <div className="footer-social-links">
              <a
                aria-label="GitHub"
                href="https://github.com/AbedRNDD"
                rel="noopener noreferrer"
                target="_blank"
              >
                <i aria-hidden="true" className="fab fa-github" />
                <span>GitHub</span>
              </a>

              <a
                aria-label="LinkedIn"
                href="https://linkedin.com/"
                rel="noopener noreferrer"
                target="_blank"
              >
                <i aria-hidden="true" className="fab fa-linkedin" />
                <span>LinkedIn</span>
              </a>

              <a
                aria-label="Instagram"
                href="https://instagram.com/"
                rel="noopener noreferrer"
                target="_blank"
              >
                <i aria-hidden="true" className="fab fa-instagram" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; 2026 Abed Rahman. Alle rechten voorbehouden..
          </p>

          <button
            className="footer-top-button"
            type="button"
            onClick={scrollToTop}
          >
            Naar boven ↑
          </button>
        </div>
      </footer>
    </>
  )
}