import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import "./About.css";
import { FaGraduationCap, FaCode, FaLaptopCode } from "react-icons/fa";

export default function About() {
  const stats = [
    { label: "LeetCode Solved", value: "150+", icon: <FaCode className="text-yellow-500" /> },
    { label: "Projects Completed", value: "10+", icon: <FaLaptopCode className="text-blue-500" /> },
    { label: "Current CGPA", value: "9.2+", icon: <FaGraduationCap className="text-green-500" /> }
  ];

  const codeString = `{
  "name": "Dashrat Rajpurohit",
  "location": "Jodhpur, RJ",
  "role": "MERN Stack Developer",
  "traits": ["Clean Code", "System Thinker", "UX-Focused"],
  "focus": "Scalable Web Architecture",
  "education": "CSE @ CodingGita"
}`;

  return (
    <section className="about-section" id="about">
      <Helmet>
        <title>About | Dashrat Rajpurohit Engineering Profile</title>
        <meta name="description" content="Learn more about Dashrat Rajpurohit, a Computer Science Engineering student at CodingGita specializing in MERN stack development, UI/UX design, and clean scalable code." />
      </Helmet>
      <div className="about-container">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="about-header"
        >
          <span className="about-badge">About Me</span>
          <h2>Driven by <span>Design</span>, Balanced by <span>Code</span></h2>
        </motion.div>

        <div className="about-grid">
          
          {/* Left: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="about-text-content"
          >
            <p className="lead-bio">
              I am a <strong>Computer Science Engineering</strong> student at CodingGita with a deep-seated passion for bridging the gap between 
              aesthetics and functionality. 
            </p>
            <p className="main-bio">
              My approach is rooted in understanding systems from the ground up, allowing me to solve technical problems without 
              guesswork. Specializing in <strong>React, Node.js, and Figma</strong>, I focus on creating responsive, 
              user-centric interfaces that are as functional as they are visually compelling. 
            </p>
            <p className="main-bio">
              Beyond the screen, my strategic thinking is fueled by competitive gaming and football, translating into fast 
              decision-making and a collaborative mindset in high-pressure environments.
            </p>

            {/* Metrics Row */}
            <div className="about-stats">
              {stats.map((stat, idx) => (
                <div className="stat-card" key={idx}>
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-info">
                    <h4>{stat.value}</h4>
                    <span>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Code Card Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="about-visual-content"
          >
            <div className="code-window">
              <div className="window-header">
                <div className="dot red"></div>
                <div className="dot yellow"></div>
                <div className="dot green"></div>
                <span className="window-title">profile.json</span>
              </div>
              <div className="window-body">
                <pre>
                  <code>
                    <span className="code-key">"name"</span>: <span className="code-val">"Dashrat Rajpurohit"</span>,
                    <br />
                    <span className="code-key">"role"</span>: <span className="code-val">"Full Stack Developer"</span>,
                    <br />
                    <span className="code-key">"location"</span>: <span className="code-val">"Jodhpur, India"</span>,
                    <br />
                    <span className="code-key">"stack"</span>: [
                      <br />
                      &nbsp;&nbsp;<span className="code-val">"MongoDB"</span>, <span className="code-val">"Express"</span>, 
                      <br />
                      &nbsp;&nbsp;<span className="code-val">"React"</span>, <span className="code-val">"Node.js"</span>
                      <br />
                    ],
                    <br />
                    <span className="code-key">"traits"</span>: [
                      <br />
                      &nbsp;&nbsp;<span className="code-val">"System Thinker"</span>, 
                      <br />
                      &nbsp;&nbsp;<span className="code-val">"Design Led"</span>
                      <br />
                    ]
                  </code>
                </pre>
              </div>
              <div className="code-badge">
                System Thinking Enabled
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
