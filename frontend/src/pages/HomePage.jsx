import { Link } from 'react-router'
import ContactForm from '../components/ContactForm'

export default function HomePage() {
  return (
    <main>
      {/* Introductie */}
      <section className="box-container">
        <div className="box box1">
          <img
            alt="Geanimeerde profielfoto van Abed Rahman"
            className="box-image"
            src="/img/cv-main-photo.gif"
          />
        </div>

        <div className="box box2">
          <div className="intro-text">
            <h1>Hoi, ik ben Abed Rahman</h1>
            <p className="text-cv">
              Ik ben HBO-ICT-student aan De Haagse Hogeschool
              met een focus op Software Engineering.
              Op deze portfolio laat ik mijn projecten,
              vaardigheden en ontwikkeling tijdens mijn opleiding zien.
            </p>
          </div>
        </div>

        <div className="box box3">
          <img
            alt="Werkplek met bureau en computer"
            className="box-image"
            src="/img/deskcv.webp"
          />
        </div>
      </section>

      {/* Studie en ervaring */}
      <section className="box-container">
        <h2 className="visually-hidden">Studie en ervaring</h2>

        <div className="box box4">
          <img
            alt="Geanimeerde visual van mijn portfolio"
            className="box-image"
            src="/img/gifcv.gif"
          />
        </div>

        <article className="box box5">
          <div className="experience-content">
            <div className="box5-experience">
              <div className="box5-experience-content">
                <p className="experience-year">Heden</p>
                <h2>HBO-ICT student</h2>
                <p className="experience-company">
                  De Haagse Hogeschool
                </p>
                <p>
                  Tijdens mijn opleiding werk ik aan software-
                  en webprojecten. Daarbij ontwikkel ik mijn
                  kennis van onder andere Java, HTML, CSS,
                  JavaScript, Git en softwareontwerp.
                </p>
              </div>
            </div>
          </div>
        </article>

        <div className="box box6">
          <img
            alt="Foto van een auto"
            className="box-image"
            src="/img/hondcv.avif"
          />
        </div>
      </section>

      {/* Opleiding en vaardigheden */}
      <section className="box-container">
        <div className="box box7">
          <div className="education-content">
            <div className="education-item">
              <span className="degree">HBO-ICT</span>
              <span className="university">
                De Haagse Hogeschool
              </span>
              <span className="date">Heden</span>
            </div>

            <div className="education-arrow">
              <i
                aria-hidden="true"
                className="fa-solid fa-arrow-down-long"
              />
            </div>

            <div className="education-item">
              <span className="degree">Software Engineering</span>
              <span className="university">
                Specialisatie binnen HBO-ICT
              </span>
              <span className="date">Heden</span>
            </div>
          </div>
        </div>

        <div className="box box8">
          <div className="parallax-image" />
        </div>

        <div className="box box9" id="Skills">
          <div className="skills-content">
            <h2 className="h1skills">Vaardigheden</h2>

            <div className="skills-grid">
              <div className="skill-item">
                <i aria-hidden="true" className="fa-solid fa-code" />
                <div>
                  <strong>HTML &amp; CSS</strong>
                  <span>Frontend</span>
                </div>
              </div>

              <div className="skill-item">
                <i aria-hidden="true" className="fa-brands fa-js" />
                <div>
                  <strong>JavaScript</strong>
                  <span>Interactie &amp; DOM</span>
                </div>
              </div>

              <div className="skill-item">
                <i aria-hidden="true" className="fa-brands fa-java" />
                <div>
                  <strong>Java</strong>
                  <span>OOP &amp; applicaties</span>
                </div>
              </div>

              <div className="skill-item">
                <i aria-hidden="true" className="fa-brands fa-github" />
                <div>
                  <strong>Git &amp; GitHub</strong>
                  <span>Versiebeheer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interesses */}
      <section className="box-container">
        <h2 className="visually-hidden">Interesses</h2>

        <div className="box box10">
          <img
            alt="Foto van een sneaker"
            className="box-image"
            src="/img/airforcecv2.jpg"
          />

          <div className="Hobby-overlay">
            <div className="Hobby">3D-printen</div>
            <div className="Hobby">Webdesign</div>
            <div className="Hobby">Technologie</div>
          </div>
        </div>

        <div className="box box11" id="Interesses">
          <div className="portfolio-content">
            <div className="contact-box">
              <p>
                Naast programmeren ben ik geïnteresseerd in
                technologie, webdesign en 3D-printen.
                Ik vind het leuk om nieuwe ideeën uit te
                proberen en daarbij techniek en ontwerp
                te combineren.
              </p>
            </div>
          </div>
        </div>

        <div className="box box12">
          <img
            alt="Illustratie van een beer"
            className="box-image"
            src="/img/luckybearcv.webp"
          />
        </div>
      </section>

      {/* Social media */}
      <nav
        aria-label="Social media"
        className="box-container social-boxes"
      >
        <a
          aria-label="X-profiel"
          className="box box13"
          href="https://x.com/"
        >
          X
        </a>

        <a
          aria-label="LinkedIn-profiel"
          className="box box14"
          href="https://linkedin.com/"
        >
          LinkedIn
        </a>

        <a
          aria-label="GitHub-profiel"
          className="box box15"
          href="https://github.com/AbedRNDD"
        >
          GitHub
        </a>
      </nav>

      {/* Contact */}
      <section className="box-container" id="Contact">
        <h2 className="visually-hidden">Contact</h2>

        <div className="box box16">
          <div className="contact-info">
            <h2>Contact</h2>
            <address>Den Haag, Nederland</address>

            <div className="social-icons">
              <a
                aria-label="GitHub"
                href="https://github.com/AbedRNDD"
              >
                <i aria-hidden="true" className="fab fa-github" />
              </a>

              <a
                aria-label="LinkedIn"
                href="https://linkedin.com/"
              >
                <i aria-hidden="true" className="fab fa-linkedin" />
              </a>

              <a
                aria-label="Instagram"
                href="https://instagram.com/"
              >
                <i aria-hidden="true" className="fab fa-instagram" />
              </a>
            </div>
          </div>
        </div>

        <div className="box box17">
          <div className="contact-cta">
            <h2>Meer van mijn werk bekijken?</h2>
            <p>
              Bekijk mijn projecten om te zien aan welke
              software- en webapplicaties ik tijdens mijn
              opleiding heb gewerkt.
            </p>

            <Link
              className="submit-btn contact-link"
              to="/projects"
            >
              Bekijk projecten
            </Link>
          </div>
        </div>
      </section>

      <ContactForm />
    </main>
  )
}