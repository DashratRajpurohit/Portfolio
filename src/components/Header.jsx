import "./Header.css"
import { useState, useEffect } from "react"
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { SiLeetcode } from "react-icons/si"

function Header() {

    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }

        window.addEventListener("scroll", handleScroll)

        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header className={scrolled ? "header scroll" : "header"}>
            <div className="logo">
                <h1><span>D</span>ashrat</h1>
            </div>

            <ul className="links">
                <li><a href="#hero">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#project">Project</a></li>
                <li><a href="#certificates">Certificates</a></li>
                <li><a href="#serv">Services</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>

            <ul className="icons">
                <li>
                    <a
                        href="https://github.com/DashratRajpurohit"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                    >
                        <FaGithub />
                    </a>
                </li>
                <li>
                    <a
                        href="https://www.linkedin.com/in/dashrat-rajpurohit/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                    >
                        <FaLinkedin />
                    </a>
                </li>
                <li>
                    <a
                        href="https://www.instagram.com/dashrat_singh_rajpurohit/?hl=en"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Instagram"
                    >
                        <FaInstagram />
                    </a>
                </li>
                <li>
                    <a
                        href="https://x.com/Dashrat_Singh_"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="X"
                    >
                        <FaXTwitter />
                    </a>
                </li>
                <li>
                    <a
                        href="https://leetcode.com/u/Dashrat-Rajpurohit/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LeetCode"
                    >
                        <SiLeetcode />
                    </a>
                </li>
            </ul>
        </header>
    )
}

export default Header
