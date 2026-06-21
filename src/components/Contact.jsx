import "../styles/Contact.css";

import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Contact() {

  const titleVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.98,
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,

      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="contact"
      className="contact"
    >

      <motion.div
        className="contact-header"

        variants={titleVariants}

        initial="hidden"

        whileInView="visible"

        viewport={{
          once: false,
          amount: 0.3,
        }}
      >

        <h2>
          [<span> Launch Your Idea </span>]
        </h2>

        <p>
          Connect. Collaborate. Create.
        </p>

      </motion.div>
      <div className="contact-container">
        <motion.div
          className="contact-card"

          variants={contentVariants}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: false,
            amount: 0.2,
          }}
        >

          <div className="contact-info">

            <div className="contact-item">

              <FaEnvelope />

              <span>
                ahmad.fadel52.af@gmail.com
              </span>

            </div>

          </div>

          <div className="social-links">

            <a href="https://github.com/Fadel-afk" target="_blank" >
              <FaGithub />
              Github
            </a>

            <a href="https://www.linkedin.com/in/ahmad-fadel9/" target="_blank">
              <FaLinkedin />
              LinkedIn
            </a>

          </div>

          <a
            href="mailto:ahmad.fadel52.af@gmail.com"
            className="email-btn"
          >
            <FaEnvelope />
            Send me an email
          </a>

        </motion.div>
      </div>
    </section>
  );
}

export default Contact;