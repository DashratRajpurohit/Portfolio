import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaGitAlt, FaGithub, FaFigma, FaHtml5, FaCss3Alt, FaServer } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiExpress, SiMongodb, SiTypescript } from "react-icons/si";
import { Brain, Code2, Terminal, Globe, Database, Server } from "lucide-react";
import "./Skills.css";

const skills = {
    "Frontend Magic": [
        { name: "React", icon: <FaReact className="icon-react" />, color: "rgba(59, 130, 246, 0.08)" },
        { name: "JavaScript", icon: <SiJavascript className="icon-js" />, color: "rgba(250, 204, 21, 0.08)" },
        { name: "TypeScript", icon: <SiTypescript className="icon-ts" />, color: "rgba(37, 99, 235, 0.08)" },
        { name: "HTML5", icon: <FaHtml5 className="icon-html" />, color: "rgba(234, 88, 12, 0.08)" },
        { name: "CSS3", icon: <FaCss3Alt className="icon-css" />, color: "rgba(37, 99, 235, 0.08)" },
        { name: "Tailwind", icon: <SiTailwindcss className="icon-tailwind" />, color: "rgba(6, 182, 212, 0.08)" },
    ],
    "Backend & Database": [
        { name: "C / C++", icon: <Code2 className="icon-cpp" />, color: "rgba(29, 78, 216, 0.08)" },
        { name: "Node.js", icon: <FaNodeJs className="icon-node" />, color: "rgba(22, 163, 74, 0.08)" },
        { name: "Express", icon: <SiExpress className="icon-express" />, color: "rgba(71, 85, 105, 0.08)" },
        { name: "MongoDB", icon: <SiMongodb className="icon-mongo" />, color: "rgba(34, 197, 94, 0.08)" },
        { name: "Supabase", icon: <Database className="icon-supabase" />, color: "rgba(16, 185, 129, 0.08)" },
        { name: "REST APIs", icon: <Server className="icon-api" />, color: "rgba(100, 116, 139, 0.08)" },
    ],
    "Tools & AI": [
        { name: "Gemini AI", icon: <Brain className="icon-ai" />, color: "rgba(59, 130, 246, 0.08)" },
        { name: "Git", icon: <FaGitAlt className="icon-git" />, color: "rgba(240, 80, 50, 0.08)" },
        { name: "GitHub", icon: <FaGithub className="icon-github" />, color: "rgba(15, 23, 42, 0.08)" },
        { name: "Postman", icon: <Terminal className="icon-postman" />, color: "rgba(249, 115, 22, 0.08)" },
        { name: "Figma", icon: <FaFigma className="icon-figma" />, color: "rgba(168, 85, 247, 0.08)" },
        { name: "Vercel", icon: <Globe className="icon-vercel" />, color: "rgba(15, 23, 42, 0.08)" },
    ],
};

const learning = [
    { name: "Next.js", icon: <Globe className="text-white" /> },
    { name: "DSA (150+ LC)", icon: <Brain className="text-pink-500" /> }
]

export default function Skills() {
    return (
        <section className="skills-section" id="skills">
            <div className="skills-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="skills-header"
                >
                    <h2>Technical Skills</h2>
                    <p>My technical toolbox. I'm always adding more tools to my arsenal.</p>
                </motion.div>

                <div className="skills-grid">
                    {Object.entries(skills).map(([category, items], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="skills-group-card"
                        >
                            <h3>
                                {category}
                                <span className="dot"></span>
                            </h3>
                            <div className="skills-list-wrapper">
                                {items.map((skill) => (
                                    <div
                                        key={skill.name}
                                        style={{ backgroundColor: skill.color }}
                                        className="skill-item-card"
                                    >
                                        <span className="skill-icon">{skill.icon}</span>
                                        <span className="skill-name">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="learning-banner"
                >
                    <div className="learning-content">
                        <div className="learning-text">
                            <h3>Currently Learning</h3>
                            <p>Expanding my horizons with new technologies.</p>
                        </div>

                        <div className="learning-icons">
                            {learning.map((item) => (
                                <div key={item.name} className="learning-item">
                                    <span className="l-icon">{item.icon}</span>
                                    <span className="l-name">{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
