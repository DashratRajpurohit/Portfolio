import "./Contact.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {

  return (
    <section className="contact" id="contact">

      <div className="title">
        <h2>Contact Me</h2>
      </div>

      <div className="contact-container">

        {/* LEFT INFO */}

        <div className="contact-info">

          <h3>Get In Touch</h3>

          <p>
            If you want to work together or have any questions,
            feel free to contact me.
          </p>

          <div className="info-item">
            <FaEnvelope className="contact-icon" aria-hidden="true"/>
            <span aria-label="Email">dashratsingh5588@gmail.com</span>
          </div>

          <div className="info-item">
            <FaPhone className="contact-icon" aria-hidden="true"/>
            <span aria-label="Phone Number">+91 8114496781</span>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt className="contact-icon" aria-hidden="true"/>
            <span aria-label="Location">Jodhpur, Rajasthan, India</span>
          </div>

        </div>

        {/* RIGHT FORM */}

        <form className="contact-form" aria-label="Contact form">

          <input
            type="text"
            placeholder="Your Name"
            name="name"
            aria-label="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            name="email"
            aria-label="Your Email"
            required
          />

          <textarea
            placeholder="Your Message"
            name="message"
            aria-label="Your Message"
            rows="6"
            required
          ></textarea>

          <button type="submit" aria-label="Send Message button">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );

}

export default Contact;
