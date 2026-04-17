import "./Figma.css"
import { FaFigma, FaExternalLinkAlt } from "react-icons/fa"
import { motion } from "framer-motion"

const figmaDesigns = [
  {
    title: "EcoShop Design System",
    desc: "A high-fidelity mobile & web design for a modern fashion brand, featuring a complete design system and component library.",
    preview: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=2070&auto=format&fit=crop",
    link: "https://www.figma.com/community/file/example1"
  },
  {
    title: "SaaS Dashboard UI",
    desc: "Comprehensive dashboard design with dark mode, complex data visualizations, and interactive prototypes.",
    preview: "https://images.unsplash.com/photo-1551288049-bbbda536639a?q=80&w=2070&auto=format&fit=crop",
    link: "https://www.figma.com/community/file/example2"
  },
  {
    title: "Portfolio Brand Identity",
    desc: "Custom identity design and layout exploration built with Atomic Design principles for professional branding.",
    preview: "https://images.unsplash.com/photo-1613909209432-d9bcff29119c?q=80&w=2070&auto=format&fit=crop",
    link: "https://www.figma.com/community/file/example3"
  }
]

export default function Figma() {
  const openLink = (url) => {
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="figma-section" id="figma">
      <div className="section-header">
        <span className="section-badge">UI/UX Works</span>
        <h2 className="section-title">Design <span>Excellence</span></h2>
      </div>

      <div className="figma-grid">
        {figmaDesigns.map((design, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            key={index} 
            className="figma-card"
          >
            <div className="figma-media">
              <img src={design.preview} alt={`${design.title} UI/UX Case Study`} loading="lazy" />
              <div className="figma-overlay">
                <button onClick={() => openLink(design.link)} className="figma-visit-btn">
                  <FaFigma /> View Project
                </button>
              </div>
            </div>
            <div className="figma-body">
              <h3>{design.title}</h3>
              <p>{design.desc}</p>
              <button onClick={() => openLink(design.link)} className="figma-text-link">
                Figma Community <FaExternalLinkAlt />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
