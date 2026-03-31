import { useEffect } from "react"
import "./Hero.css"

export default function Hero() {
  useEffect(() => {
    const aboutSection = document.getElementById("about")
    if (!aboutSection) return

    const root = document.documentElement
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            root.classList.add("handoff-photo")
          } else {
            root.classList.remove("handoff-photo")
          }
        })
      },
      { threshold: 0.35 },
    )

    observer.observe(aboutSection)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="orb orb-one" />
        <span className="orb orb-two" />
        <span className="orb orb-three" />
      </div>

      <div className="hero-container">
        <div className="hero-text">
          <div className="hero-pill">Jodhpur, Rajasthan · Open for remote internships</div>
          <p className="hero-kicker">Full-stack engineer & design-led builder</p>
          <h1>Dashrat Rajpurohit</h1>
          <p className="hero-lede">
            I craft responsive web products that balance crisp UI with solid engineering—shipping from idea to deploy with the MERN stack,
            design systems, and thoughtful interactions. <span aria-hidden="true">🚀</span>
          </p>

          <div className="hero-tags" aria-label="Core skill tags">
            <span>MERN & REST</span>
            <span>Design systems</span>
            <span>Cloud deploys</span>
            <span>UI polish</span>
          </div>

          <div className="hero-actions">
            <a className="hero-btn primary" href="#contact">
              Contact Me
            </a>
            <a className="hero-btn ghost" href="#project">
              View Projects
            </a>
          </div>

          <div className="hero-metrics" aria-label="Career highlights">
            <div className="metric">
              <strong>12+</strong>
              <span>Projects shipped</span>
            </div>
            <div className="metric">
              <strong>06</strong>
              <span>Certifications</span>
            </div>
            <div className="metric">
              <strong>03</strong>
              <span>Hackathons</span>
            </div>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-photo shared-photo">
            <img
              src="https://res.cloudinary.com/dyp6zbyjd/image/upload/v1773767557/WhatsApp_Image_2025-11-16_at_10.40.09_b162367d-Photoroom_pmy4ii.png"
              alt="Dashrat Rajpurohit portrait"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="hero-card" aria-label="Currently crafting">
            <p>Currently crafting</p>
            <h3>Full-stack dashboards & AI-assisted workflows</h3>
            <div className="hero-card-tags">
              <span>Next.js</span>
              <span>Node · Express</span>
              <span>MongoDB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
