import "./Footer.css"
import { FaGithub, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { SiLeetcode } from "react-icons/si"

function Footer() {
  const socials = [
    { icon: FaGithub, url: "https://github.com/DashratRajpurohit", label: "GitHub" },
    { icon: FaLinkedin, url: "https://www.linkedin.com/in/dashrat-rajpurohit/", label: "LinkedIn" },
    { icon: FaYoutube, url: "https://youtube.com/@dashrat", label: "YouTube" },
    { icon: FaXTwitter, url: "https://x.com/Dashrat_Singh_", label: "X" },
    { icon: SiLeetcode, url: "https://leetcode.com/u/Dashrat-Rajpurohit/", label: "LeetCode" },
    { icon: FaInstagram, url: "https://www.instagram.com/dashrat_singh_rajpurohit/?hl=en", label: "Instagram" }
  ]

  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© 2026 Dashrat Rajpurohit | Crafted with React</p>

        <div className="social-icons">
          {socials.map((social, index) => (
            <button 
              key={index}
              onClick={() => window.open(social.url, "_blank")}
              className="footer-social-btn"
              aria-label={social.label}
            >
              <social.icon />
            </button>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
