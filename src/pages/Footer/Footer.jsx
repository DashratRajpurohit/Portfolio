import "./Footer.css"
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { SiLeetcode } from "react-icons/si"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© 2026 Dashrat Rajpurohit</p>

        <div className="social-icons">
          <a
            href="https://github.com/DashratRajpurohit"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/dashrat-rajpurohit/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.instagram.com/dashrat_singh_rajpurohit/?hl=en"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            href="https://x.com/Dashrat_Singh_"
            target="_blank"
            rel="noreferrer"
            aria-label="X"
          >
            <FaXTwitter />
          </a>
          <a
            href="https://leetcode.com/u/Dashrat-Rajpurohit/"
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
          >
            <SiLeetcode />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
