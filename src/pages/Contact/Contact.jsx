import { useRef, useState } from "react";
import "./Contact.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaCheckCircle, FaLinkedin, FaGithub } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";

export default function Contact() {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    const SERVICE_ID = "service_lo7qh2f";
    const TEMPLATE_ID = "template_v8we042";
    const PUBLIC_KEY = "BnmaKsRZXQ0tY38Uf";

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
          setIsSent(true);
          form.current.reset();
          setTimeout(() => setIsSent(false), 5000);
      }, (error) => {
          alert("Failed to send message. Please check EmailJS configuration.");
      });
  };

  const contactDetails = [
    { icon: <FaEnvelope />, label: "Email", value: "dashratsingh5588@gmail.com", link: "mailto:dashratsingh5588@gmail.com" },
    { icon: <FaLinkedin />, label: "LinkedIn", value: "dashrat-rajpurohit", link: "https://www.linkedin.com/in/dashrat-rajpurohit/" },
    { icon: <FaMapMarkerAlt />, label: "Location", value: "Jodhpur, Rajasthan, India", link: null }
  ];

  return (
    <section className="contact-section" id="contact">
      <Helmet>
        <title>Contact | Dashrat Rajpurohit (Full Stack Developer)</title>
        <meta name="description" content="Get in touch with Dashrat Rajpurohit for collaboration, freelance architecture, or technical projects. Available for mid-to-large scale system design and global infrastructure projects." />
      </Helmet>
      <div className="contact-container">
        <div className="title">
          <h2>Let's <span>Talk</span></h2>
        </div>

        <div className="contact-grid">
          {/* Left: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="contact-info-card"
          >
            <h3>Contact Details</h3>
            <p>I'm always open to discussing new technical challenges and collaborative projects.</p>
            
            <div className="contact-details-list">
              {contactDetails.map((detail, idx) => (
                <div 
                  key={idx} 
                  className="detail-item"
                  onClick={() => detail.link && window.open(detail.link, "_blank")}
                  style={{ cursor: detail.link ? "pointer" : "default" }}
                >
                  <div className="detail-icon">{detail.icon}</div>
                  <div className="detail-content">
                    <span className="detail-label">{detail.label}</span>
                    <span className="detail-value">{detail.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="contact-form-card"
          >
            <form ref={form} onSubmit={sendEmail}>
              <div className="form-group">
                <label>FULL NAME</label>
                <input type="text" name="from_name" placeholder="Enter your name" required />
              </div>
              
              <div className="form-group">
                <label>EMAIL ADDRESS</label>
                <input type="email" name="user_email" placeholder="Enter your email" required />
              </div>

              <div className="form-group">
                <label>MESSAGE</label>
                <textarea name="message" rows="5" placeholder="How can I help you?" required></textarea>
              </div>

              <button type="submit" className="submit-btn" disabled={isSent}>
                {isSent ? (
                  <span className="sent-text"><FaCheckCircle /> Message Sent</span>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
