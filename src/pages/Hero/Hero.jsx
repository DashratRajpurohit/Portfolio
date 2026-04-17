import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { SiLeetcode } from "react-icons/si"
import { Helmet } from "react-helmet"
import "./Hero.css"

export default function Hero() {
  const navigate = useNavigate();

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

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
        const offset = 100
        const bodyRect = document.body.getBoundingClientRect().top
        const elementRect = element.getBoundingClientRect().top
        const elementPosition = elementRect - bodyRect
        const offsetPosition = elementPosition - offset

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        })
    }
  }

  const openLink = (url) => {
    window.open(url, "_blank");
  }

  const socialLinks = [
    { icon: <FaGithub />, url: "https://github.com/DashratRajpurohit", label: "GitHub" },
    { icon: <FaLinkedin />, url: "https://www.linkedin.com/in/dashrat-rajpurohit/", label: "LinkedIn" },
    { icon: <FaYoutube />, url: "https://youtube.com/@dashrat", label: "YouTube" },
    { icon: <FaXTwitter />, url: "https://x.com/Dashrat_Singh_", label: "X" },
    { icon: <SiLeetcode />, url: "https://leetcode.com/u/Dashrat-Rajpurohit/", label: "LeetCode" },
    { icon: <FaInstagram />, url: "https://instagram.com/dashrat_singh_rajpurohit", label: "Instagram" }
  ]

  return (
    <section className="hero" id="hero">
      <Helmet>
        <title>Dashrat Rajpurohit | Full Stack MERN Developer & UI/UX Designer</title>
        <meta name="description" content="Official portfolio of Dashrat Rajpurohit. Full-stack engineer & design-led builder specializing in MERN stack, React, and modern UI architectures. Based in Jodhpur, Rajasthan." />
      </Helmet>
      <div className="hero-bg" aria-hidden="true">
        <span className="orb orb-one" />
        <span className="orb orb-two" />
        <span className="orb orb-three" />
      </div>

      <div className="hero-container">
        <div className="hero-text">
          <div className="hero-pill">Jodhpur, Rajasthan · CSE Engineer</div>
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
            <button onClick={() => navigate("/contact")} className="hero-btn primary">
              Contact Me
            </button>
            <button onClick={() => window.open("https://docs.google.com/document/d/1n_VJtY41iVg0hZK60_XBc1XW9PrjaQq8qRlgfHb-KrE/edit?usp=sharing", "_blank")} className="hero-btn ghost">
              View Resume
            </button>
          </div>

          <div className="hero-socials">
            {socialLinks.map((social, index) => (
              <button 
                key={index}
                onClick={() => openLink(social.url)}
                className="social-icon-btn"
                aria-label={social.label}
              >
                {social.icon}
              </button>
            ))}
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-photo shared-photo">
            <img
              src="https://res.cloudinary.com/dyp6zbyjd/image/upload/v1773767557/WhatsApp_Image_2025-11-16_at_10.40.09_b162367d-Photoroom_pmy4ii.png"
              alt="Dashrat Rajpurohit - Full Stack Developer and UI/UX Designer Portrait"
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
