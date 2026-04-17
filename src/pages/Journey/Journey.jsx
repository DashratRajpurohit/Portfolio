import React from "react";
import "./Journey.css";
import { motion } from "framer-motion";
import { GraduationCap, School, BookOpen, Briefcase } from "lucide-react";
import { Helmet } from "react-helmet";

const timelineData = [
    {
        year: "2026",
        title: "Freelance Full Stack Developer",
        institution: "PNC Public School",
        description: "Built a secure School Management System with role-based multi dashboards and a Summer Camp platform with landing pages, dynamic registration, and an admin panel.",
        category: "EXPERIENCE",
        icon: <Briefcase />
    },
    {
        year: "2025 – Present",
        title: "B.E. in Computer Engineering",
        institution: "Swaminarayan University, Kalol",
        description: "Pursuing Bachelor's in Computer Engineering at Swaminarayan University, Kalol. CGPA: 9.2/10. Specializing in Full Stack Development (MERN) and System Design through Coding Gita collaboration.",
        category: "EDUCATION",
        icon: <GraduationCap />
    },
    {
        year: "2023 – 2025",
        title: "Higher Secondary (12th)",
        institution: "Shree Swaminarayan International School",
        description: "Completed Higher Secondary Education at Shree Swaminarayan International School with a focus on Science/Mathematics.",
        category: "EDUCATION",
        icon: <School />
    },
    {
        year: "2021 – 2023",
        title: "Secondary School (10th)",
        institution: "Shree Swaminarayan International School",
        description: "Completed Secondary School Foundation at Shree Swaminarayan International School.",
        category: "EDUCATION",
        icon: <BookOpen />
    }
];

export default function Journey() {
    return (
        <section className="journey-section" id="journey">
            <Helmet>
                <title>My Journey | Dashrat Rajpurohit Experience & Education</title>
                <meta name="description" content="A comprehensive timeline of Dashrat Rajpurohit's career as a Full Stack Developer, including his work with PNC Public School and his engineering studies." />
            </Helmet>
            <div className="journey-container">
                <div className="title">
                    <h2>My <span>Journey</span></h2>
                </div>

                <div className="timeline">
                    <div className="timeline-line"></div>
                    
                    {timelineData.map((item, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="timeline-item"
                        >
                            <div className="timeline-year">
                                <span>{item.year}</span>
                            </div>
                            
                            <div className="timeline-dot">
                                {item.icon}
                            </div>
                            
                            <div className="timeline-card">
                                <div className="card-arrow"></div>
                                <div className="card-header">
                                    <h3>{item.title}</h3>
                                    <h4>{item.institution}</h4>
                                </div>
                                <p>{item.description}</p>
                                <div className="category-tag">{item.category}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
