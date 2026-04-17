import "./Achievements.css"
import { FaAward, FaMedal, FaCertificate, FaStar } from "react-icons/fa"
import { Helmet } from "react-helmet"

const achievements = [
  {
    title: "1st Place - University Coding Contest",
    org: "Swaminarayanan University",
    desc: "Achieved top rank among 500+ participants in a 24-hour competitive programming challenge.",
    icon: FaMedal,
    color: "#FFD700"
  },
  {
    title: "LeetCode 500+ Problems Solved",
    org: "LeetCode",
    desc: "Consistently solved problems across various domains including DP, Graphs, and Trees.",
    icon: FaStar,
    color: "#FFA500"
  },
  {
    title: "Google Cloud Certified: Fundamentals",
    org: "Google Cloud",
    desc: "Demonstrated proficiency in cloud concepts, security, and infrastructure.",
    icon: FaCertificate,
    color: "#4285F4"
  },
  {
    title: "Best UI Design Award",
    org: "DesignCon 2025",
    desc: "Recognized for the most user-centric and accessible interface in the regional showcase.",
    icon: FaAward,
    color: "#E91E63"
  }
]

export default function Achievements() {
  return (
    <section className="achievements" id="achievements">
      <Helmet>
        <title>Achievements | Awards & Accolades - Dashrat Rajpurohit</title>
        <meta name="description" content="Visualizing professional recognition and university coding achievements of Dashrat Rajpurohit, including LeetCode milestones and design awards." />
      </Helmet>
      <div className="title">
        <h2>Achievements</h2>
      </div>

      <div className="achievements-container">
        {achievements.map((item, index) => (
          <div className="achievement-card" key={index}>
            <item.icon className="achievement-icon" style={{ color: item.color }} />
            <h3>{item.title}</h3>
            <p className="achievement-org">{item.org}</p>
            <p className="achievement-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
