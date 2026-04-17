import "./Hackathon.css"
import { FaTrophy, FaLightbulb, FaRocket } from "react-icons/fa"
import { Helmet } from "react-helmet"

const hackathons = [
  {
    title: "National Level Hackathon 2025",
    problem: "Real-time carbon footprint tracking for urban logistics.",
    solution: "Developed a MERN-based dashboard that integrates with IoT sensors to provide live emission data and route optimization.",
    outcome: "Winner - Most Innovative Solution",
    link: "#"
  },
  {
    title: "CodeGita Winter Hack",
    problem: "Bridging the gap between students and remote internships.",
    solution: "A decentralized portal for verified coding assessments and automated interview scheduling.",
    outcome: "Top 5 Finalist",
    link: "#"
  },
  {
    title: "Smart India Hackathon",
    problem: "Streamlining inventory management for rural healthcare centers.",
    solution: "Built a low-bandwidth progressive web app with offline sync capabilities using PouchDB and CouchDB.",
    outcome: "Recognized for Technical Depth",
    link: "#"
  }
]

export default function Hackathon() {
  return (
    <section className="hackathon reveal" id="hackathon">
      <Helmet>
        <title>Hackathons | Coding Competitions - Dashrat Rajpurohit</title>
        <meta name="description" content="Browse the hackathons and technical challenges won by Dashrat Rajpurohit, featuring innovative MERN and IoT solutions for urban logistics and healthcare." />
      </Helmet>
      <div className="title">
        <h2>Hackathons</h2>
      </div>

      <div className="hackathon-container">
        {hackathons.map((hack, index) => (
          <div className="hackathon-card" key={index}>
            <div className="hackathon-header">
              <FaTrophy className="medal-icon" />
              <h3>{hack.title}</h3>
            </div>
            
            <div className="hackathon-content">
              <div className="hackathon-item">
                <FaLightbulb className="item-icon" />
                <div>
                  <h4>Problem Statement</h4>
                  <p>{hack.problem}</p>
                </div>
              </div>

              <div className="hackathon-item">
                <FaRocket className="item-icon" />
                <div>
                  <h4>Our Solution</h4>
                  <p>{hack.solution}</p>
                </div>
              </div>

              <div className="outcome-badge">
                {hack.outcome}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
