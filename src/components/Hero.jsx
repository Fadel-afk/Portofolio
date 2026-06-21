import { useState, useRef } from "react";
import { FiCopy } from "react-icons/fi";
import { FaAngleRight } from "react-icons/fa6";
import { GoCheck } from "react-icons/go";
import { FaAnglesDown } from "react-icons/fa6";
import { motion } from "framer-motion";
import "../styles/Hero.css";

function Hero() {

  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ahmad.fadel52.af@gmail.com");

      setCopied(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch (error) {
      console.error("Gagal menyalin email", error);
    }
  };

  return (
    <section id="home" className="hero">

      <div className="hero-content">

        <p className="intro">Hey, I'm</p>

        <h1>AHMAD FADEL</h1>

        <div className="role">
          Full Stack Developer
        </div>

        <p className="description">
          Turning ideas into functional digital products
          <br />
          through <span>attention to detail</span>
        </p>

        <div className="hero-actions">

          <motion.a
            href="#contact"
            className="connect-btn"

            whileHover={{
              y: -4,
              scale: 1.03,
            }}

            whileTap={{
              scale: 0.96,
            }}
          >
            <span>Get In Touch</span>

            <motion.span
              className="arrow"

              animate={{
                x: [0, 4, 0],
              }}

              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              <FaAngleRight className="arrow-icon"/>
            </motion.span>
          </motion.a>

          <div className="email-container">

            <span className="email">
              ahmad.fadel52.af@gmail.com
            </span>

            <button
              className={`copy-btn ${copied ? "copied" : ""}`}
              onClick={copyEmail}
            >
              <FiCopy className="icon copy-icon" size={15} />
              <GoCheck className="icon check-icon" size={15}/>
            </button>

          </div>

        </div>

      </div>

      <div
        className="scroll-indicator"
        onClick={() => {
          document
            .getElementById("about")
            ?.scrollIntoView({
              behavior: "smooth",
            });
        }}
      >
        <span>
          <FaAnglesDown />
        </span>
      </div>

    </section>
  );
}

export default Hero;

