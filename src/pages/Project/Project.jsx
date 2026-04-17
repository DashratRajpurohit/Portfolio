import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet";
import "./Project.css";
import { certificates } from "./certificates";
import { FaGithub, FaExternalLinkAlt, FaYoutube, FaFigma, FaLaptopCode, FaGamepad, FaDraftingCompass } from "react-icons/fa";
import trustvaultImg from "../../assets/images/trustvault.png";
import elearningImg from "../../assets/images/elearning.png";

const projects = [
  // FULL STACK
  {
    title: "TrustVault Banking",
    subtitle: "Secure Financial Infrastructure",
    img: trustvaultImg,
    desc: "A secure banking management system that handles account operations, transaction history, and customer data with enterprise-grade reliability.",
    skills: ["React", "Node.js", "MongoDB", "Express", "JWT"],
    category: "Full Stack",
    github: "https://github.com/DashratRajpurohit/trustvault",
    live: "https://trustvault-app.netlify.app/",
    youtube: "https://youtube.com/demo-trustvault"
  },
  // CLONES
  {
    title: "Ferrari Digital Experience",
    subtitle: "High-Fidelity Brand Clone",
    img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1000",
    desc: "Premium Ferrari website replica featuring multi-page routing, complex animations, and a focus on luxury performance aesthetics.",
    skills: ["HTML5", "CSS3", "JavaScript", "GSAP"],
    category: "Clones",
    github: "https://github.com/DashratRajpurohit/Sem-1/tree/master/Clones/Ferrari",
    live: "https://htm-css-projects.netlify.app/clones/ferrari/glm"
  },
  {
    title: "NoteCoin Ecosystem",
    subtitle: "Crypto Learning Platform",
    img: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?q=80&w=2070&auto=format&fit=crop",
    desc: "A comprehensive crypto-education clone designed to help users understand cryptocurrency trading and market dynamics.",
    skills: ["React", "Tailwind CSS", "Crypto API"],
    category: "Clones",
    github: "https://github.com/DashratRajpurohit/Sem-1/tree/master/Clones/Notcoin",
    live: "https://htm-css-projects.netlify.app/clones/notcoin/"
  },
  // GAMES
  {
    title: "Memory Flip Master",
    subtitle: "Cognitive Visualization Game",
    img: "https://images.unsplash.com/photo-1611996575749-79a3a250f948?q=80&w=2070&auto=format&fit=crop",
    desc: "A highly interactive JS-based memory game where players match pairs using logic and visual retention techniques.",
    skills: ["JavaScript", "CSS3 Animation", "Game Logic"],
    category: "Games",
    github: "https://github.com/DashratRajpurohit/JavaScript/tree/main/Games/Memori-Game",
    live: "https://js-project-dashrat.netlify.app/games/memori-game/"
  },
  {
    title: "Whac-A-Mole Express",
    subtitle: "Time-Based Reaction Challenge",
    img: "https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=2070&auto=format&fit=crop",
    desc: "Classic arcade reaction game rebuilt with modern JavaScript, featuring difficulty scaling and high-score tracking.",
    skills: ["JavaScript", "DOM Manipulation", "CSS Modules"],
    category: "Games",
    github: "https://github.com/DashratRajpurohit/JavaScript/tree/main/Games/whack-a-Mole",
    live: "https://js-project-dashrat.netlify.app/games/whack-a-mole/"
  },
  // FRONTEND
  {
    title: "Dental Clinic Hub",
    subtitle: "Professional Healthcare Portal",
    img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1000",
    desc: "A fully responsive, multi-page healthcare website for dental professionals, focusing on appointment scheduling and patient trust.",
    skills: ["React", "Responsive Design", "Patient UI"],
    category: "Frontend",
    github: "https://github.com/DashratRajpurohit/React-js/tree/master/0_first",
    live: "https://cabinetdentaires.netlify.app/"
  },
  {
    title: "Meal Explorer API",
    subtitle: "Culinary Discovery Engine",
    img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    desc: "A recipe search engine integrating MealDB API to provide detailed cooking guides, ingredient lists, and video tutorials.",
    skills: ["React", "Rest API", "Framer Motion"],
    category: "Frontend",
    github: "https://github.com/DashratRajpurohit/React-js/tree/master/meal-explorer",
    live: "https://dashrat-rajpurohit-meal-exlporer.netlify.app/"
  },
  {
    title: "Expense Cloud Manager",
    subtitle: "Enterprise Finance Tracker",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2070&auto=format&fit=crop",
    desc: "Advanced expense system with secure cloud persistence, detailed analytics, and multi-tier user/admin management.",
    skills: ["React", "Cloud Persistence", "Admin Dashboard"],
    category: "Frontend",
    github: "https://github.com/DashratRajpurohit/Expence-management",
    live: "https://illustrious-syrniki-40b58d.netlify.app/"
  },
  // UI/UX
  {
    title: "E-Learning UI System",
    subtitle: "Educational Prototype",
    img: elearningImg,
    desc: "Complete high-fidelity design for a learning management system, focusing on student engagement and course accessibility.",
    skills: ["Figma", "Prototyping", "UX Research"],
    category: "UI/UX",
    figma: "https://www.figma.com/proto/WGDkIwH7DQfwFG1JGMb2Kj/Untitled?node-id=318-206"
  },
  {
    title: "Hospital Management UI",
    subtitle: "Healthcare Digital Identity",
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2070&auto=format&fit=crop",
    desc: "Clean, efficient hospital UI prototype designed to streamline patient registration and medical resource management.",
    skills: ["Figma", "Design Systems", "Usability"],
    category: "UI/UX",
    figma: "https://www.figma.com/proto/WGDkIwH7DQfwFG1JGMb2Kj/Untitled?node-id=268-980"
  }
];

const categories = ["All", "Full Stack", "Clones", "Games", "Frontend", "UI/UX"];

export default function Project() {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedCert, setSelectedCert] = useState(null);

  const filteredProjects = activeTab === "All" 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  const openLink = (url) => {
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="projects-wrapper">
      <Helmet>
        <title>Projects | Portfolio - Dashrat Rajpurohit</title>
        <meta name="description" content="Explore a collection of high-performance web applications, including TrustVault banking, Ferrari clones, and interactive JavaScript games built by Dashrat Rajpurohit." />
      </Helmet>
      <section className="project-section" id="project">
        <div className="section-header">
          <span className="section-badge">Recent Works</span>
          <h2 className="section-title">Bringing <span>Ideas</span> to Reality</h2>
        </div>

        <div className="project-filter">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`filter-btn ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="project-card-new" 
                key={project.title}
              >
                <div className="card-media">
                  <img src={project.img} alt={`${project.title} - ${project.subtitle}`} loading="lazy" />
                  <div className="card-overlay">
                    <div className="category-pill">{project.category}</div>
                  </div>
                </div>

                <div className="card-body">
                  <span className="project-subtitle">{project.subtitle}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.desc}</p>
                  
                  <div className="tech-stack">
                    {project.skills.map((skill, i) => (
                      <span key={i} className="tech-tag">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="card-actions">
                  {project.github && (
                    <button onClick={() => openLink(project.github)} className="action-link">
                      <FaGithub /> Code
                    </button>
                  )}
                  {project.live && (
                    <button onClick={() => openLink(project.live)} className="action-link primary">
                      <FaExternalLinkAlt /> Live
                    </button>
                  )}
                  {project.figma && (
                    <button onClick={() => openLink(project.figma)} className="action-link">
                      <FaFigma /> Design
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Certificates Section */}
      <section className="certificates-section" id="certificates">
        <div className="section-header">
          <span className="section-badge">Credentials</span>
          <h2 className="section-title">Professional <span>Achievements</span></h2>
        </div>
        
        <div className="cert-marquee">
          <div className="cert-track">
            {[...certificates, ...certificates].map((item, index) => (
              <button
                className="cert-card-new"
                key={index}
                onClick={() => setSelectedCert(item)}
              >
                <div className="cert-preview">
                  <img src={item.preview} alt={`${item.title} Certification`} loading="lazy" />
                </div>
                <div className="cert-details">
                  <h4>{item.title}</h4>
                  <p>{item.issuer}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div 
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedCert(null)} aria-label="Close modal">×</button>
              <div className="modal-header">
                <h3>{selectedCert.title}</h3>
                <p>Issued by {selectedCert.issuer}</p>
              </div>
              <div className="modal-body">
                <img src={selectedCert.preview} alt={selectedCert.title} />
              </div>
              <div className="modal-footer">
                <button 
                  className="modal-download-btn"
                  onClick={() => openLink(selectedCert.file)}
                >
                  <FaExternalLinkAlt /> View Full Size
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
