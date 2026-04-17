import { useState } from "react";
import "./Resume.css";
import { FaFilePdf, FaEye, FaTimes } from "react-icons/fa";

export default function Resume() {
  const [isOpen, setIsOpen] = useState(false);
  const resumeUrl = "https://example.com/your-resume.pdf"; // Replace with your actual resume link

  return (
    <section className="resume reveal" id="resume">
      <div className="title">
        <h2>Resume</h2>
      </div>

      <div className="resume-container">
        <div className="resume-card">
          <FaFilePdf className="pdf-icon" />
          <h3>Professional Resume</h3>
          <p>Download or view my detailed professional background, skills, and experience.</p>
          <div className="resume-actions">
            <button className="btn" onClick={() => setIsOpen(true)}>
              <FaEye /> View Resume
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="resume-modal" onClick={() => setIsOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>My Resume</h3>
              <button className="close-btn" onClick={() => setIsOpen(false)}>
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">
              <iframe 
                src={`${resumeUrl}#toolbar=0`} 
                title="Resume Viewer" 
                width="100%" 
                height="600px" 
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
