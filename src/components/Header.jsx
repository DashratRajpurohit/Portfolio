import "./Header.css"
import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { FaBars, FaTimes } from "react-icons/fa"

function Header() {
    const [scrolled, setScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const navigate = useNavigate()
    const location = useLocation()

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

    const navItems = [
        { label: "Home", path: "/", id: "hero" },
        { label: "About", path: "/about", id: "about" },
        { label: "Projects", path: "/projects", id: "project" },
        { label: "Events", path: "/events", id: "hackathon" },
        { label: "Awards", path: "/awards", id: "achievements" },
        { label: "Journey", path: "/journey", id: "journey" },
        { label: "Contact", path: "/contact", id: "contact" }
    ]

    const handleNav = (item) => {
        setIsOpen(false)
        navigate(item.path)
    }

    return (
        <header className={`${scrolled ? "header scroll" : "header"} ${isOpen ? "open" : ""}`}>
            <div className="logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
                <h1><span>D</span>ashrat</h1>
            </div>

            <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
                {isOpen ? <FaTimes /> : <FaBars />}
            </button>

            <ul className={`links ${isOpen ? "active" : ""}`}>
                {navItems.map((item) => (
                    <li key={item.id}>
                        <button 
                            className="nav-btn" 
                            onClick={() => handleNav(item)}
                            aria-label={`Scroll to ${item.label} section`}
                        >
                            {item.label}
                        </button>
                    </li>
                ))}
            </ul>
        </header>
    )
}

export default Header
