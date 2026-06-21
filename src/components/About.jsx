import { useRef, useState, useEffect } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

import {
  FaAward,
  FaLightbulb,
  FaSearch,
  FaBookOpen,
} from "react-icons/fa";

import "../styles/About.css";

function About() {

  const sectionRef = useRef(null);

  const [isMobile, setIsMobile] = useState(
    window.innerWidth <= 768
  );

  useEffect(() => {

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };

  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 10%"],
  });


  const titleYRaw = useTransform(
    scrollYProgress,
    [0, 0.3],
    [isMobile ? 100 : 200, 0]
  );

  const titleY = useSpring(
    titleYRaw,
    {
      stiffness: 80,
      damping: 25,
    }
  );

  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.3],
    [0, 1]
  );

  const imageXRaw = useTransform(
    scrollYProgress,
    [0, 0.4],
    [isMobile ? -60 : -200, 0]
  );

  const imageX = useSpring(
    imageXRaw,
    {
      stiffness: 80,
      damping: 25,
    }
  );

  const imageOpacity = useTransform(
    scrollYProgress,
    [0, 0.4],
    [0, 1]
  );


  const textXRaw = useTransform(
    scrollYProgress,
    [0, 0.4],
    [isMobile ? 60 : 200, 0]
  );

  const textX = useSpring(
    textXRaw,
    {
      stiffness: 80,
      damping: 25,
    }
  );

  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.4],
    [0, 1]
  );

  return (

    <section
      id="about"
      className="about"
      ref={sectionRef}
    >
    
      <motion.div
        className="about-header"
        style={{
          y: titleY,
          opacity: titleOpacity,
        }}
      >

        <h2>
          [<span> About Me </span>]
        </h2>

        <p>
          Code. Create. Evolve.
        </p>

      </motion.div>
      <div className="about-container">
        <div className="about-content">

          <motion.div
            className="about-image"
            style={{
              x: imageX,
              opacity: imageOpacity,
            }}
          >

            <img
              src="https://ik.imagekit.io/ahmfdl/webprofile.webp"
              alt="Ahmad Fadel"
            />

          </motion.div>

          <motion.div
            className="about-right"
            style={{
              x: textX,
              opacity: textOpacity,
            }}
          >

            <div className="about-text">

              <p>
                I'm a Full Stack Developer passionate about creating modern web applications using React, Node.js, and Next.js. <br /> I enjoy solving problems, writing clean code, and continuously learning new technologies to build better digital experiences.
              </p>

            </div>

            <div className="stats-grid">

              <div className="stat-card">
                <FaAward size={25}/>
                <p>Quality <br />Focused</p>
              </div>

              <div className="stat-card">
                <FaLightbulb size={25}/>
                <p>Creative <br /> Thinking</p>
              </div>

              <div className="stat-card">
                <FaSearch size={25}/>
                <p>Attention to <br /> Detail</p>
              </div>

              <div className="stat-card">
                <FaBookOpen size={25}/>
                <p>Learning<br />Everyday</p>
              </div>

            </div>

          </motion.div>

        </div>
      </div>
    </section>

  );
}

export default About;