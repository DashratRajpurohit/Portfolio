import { useState } from "react";
import "./About.css";
import Skills from "./Skills";

function About() {

  const [flip, setFlip] = useState(false);

  return (
    <section className="about" id="about">

      <div className="title">
        <h2>About Me</h2>
      </div>

      <div className="content">

        <div
          className="photo-card shared-photo"
          onClick={() => setFlip(!flip)}
        >

          <div className={flip ? "photo-inner flip" : "photo-inner"}>

            {/* FRONT IMAGE */}

            <div className="photo-front">
              <img
                src="https://res.cloudinary.com/dyp6zbyjd/image/upload/v1773767557/WhatsApp_Image_2025-11-16_at_10.40.09_b162367d-Photoroom_pmy4ii.png"
                alt="Dashrat Rajpurohit portrait"
              />
            </div>

            {/* BACK IMAGE */}

            <div className="photo-back">
              <img
                src="https://res.cloudinary.com/dyp6zbyjd/image/upload/v1773767677/img2_cnioxt.png"
                alt="Dashrat Rajpurohit portrait (alternate)"
              />
            </div>

          </div>

        </div>

        <div className="text-about">
          <p>
            I am a Computer Science Engineering student at CodingGita with a deep-seated passion for bridging the gap between design and
            development. My approach is rooted in understanding systems from the ground up, allowing me to solve technical problems without
            guesswork. Specializing in JavaScript, C++, and Figma, I focus on creating responsive, user-centric interfaces that are as functional
            as they are visually compelling. Beyond the screen, my strategic thinking is fueled by competitive gaming and football, which
            translate into fast decision-making and a collaborative mindset in high-pressure environments.
          </p>
        </div>

      </div>

      <Skills />

    </section>
  );
}

export default About;
