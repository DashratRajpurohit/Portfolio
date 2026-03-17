import "./Hero.css"

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg" aria-hidden="true" />

      <div className="hero-container">
        <div className="hero-text">
          <p className="hero-kicker">Hi, I'm</p>
          <h1>Dashrat Rajpurohit</h1>
          <h2>Full Stack Developer (MERN Specialist)</h2>
          <p className="hero-tagline">
            Pursuing Computer Science Engineering @Swaminarayanan University | Full Stack Developer | MERN Stack VibeCoder{" "}
            <span aria-hidden="true">🚀</span>
          </p>

          <div className="hero-actions">
            <a className="hero-btn primary" href="#contact">
              Contact
            </a>
            <a className="hero-btn" href="#about">
              Who I am
            </a>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-photo">
            <img
              src="https://res.cloudinary.com/dyp6zbyjd/image/upload/v1773767557/WhatsApp_Image_2025-11-16_at_10.40.09_b162367d-Photoroom_pmy4ii.png"
              alt="Dashrat Rajpurohit"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
