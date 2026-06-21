import "../styles/Skills.css";

import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaDocker,
  FaLinux,
  FaFigma,
  FaCss3Alt
} from "react-icons/fa";

import {
  SiJavascript,
  SiHtml5,
  SiNodedotjs,
  SiNextdotjs,
  SiPostgresql,
  SiExpress,
  SiVercel,
} from "react-icons/si";

function Skills() {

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

  const categoryVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.06,
      },
    },
  };

  const badgeVariants = {
    hidden: {
      opacity: 0,
      y: 15,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.35,
      },
    },
  };

  return (
    <section
      id="skills"
      className="skills"
    >

      <motion.div
        className="skills-header"

        variants={titleVariants}

        initial="hidden"

        whileInView="visible"

        viewport={{
          once: false,
          amount: 0.3,
        }}
      >

        <h2>
          [<span> Skills & Expertise </span>]
        </h2>

        <p>
          Learn. Adapt. Grow.
        </p>

      </motion.div>
      <div className="skill-container">
        <div className="skills-content">


          <motion.div
            className="skill-category"

            variants={categoryVariants}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: false,
              amount: 0.2,
            }}
          >

            <h3>Languages</h3>

            <div className="skills-grid">

              <motion.div
                className="skill-item"
                variants={badgeVariants}
              >
                <SiHtml5 className="skill-icon" />
                <span>HTML5</span>
              </motion.div>

              <motion.div
                className="skill-item"
                variants={badgeVariants}
              >
                <FaCss3Alt className="skill-icon" size={21} />
                <span>CSS3</span>
              </motion.div>

              <motion.div
                className="skill-item"
                variants={badgeVariants}
              >
                <SiJavascript className="skill-icon" />
                <span>JavaScript</span>
              </motion.div>

              

            </div>

          </motion.div>


          <motion.div
            className="skill-category"

            variants={categoryVariants}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: false,
              amount: 0.2,
            }}
          >

            <h3>Frameworks & Libraries</h3>

            <div className="skills-grid">

              <motion.div
                className="skill-item"
                variants={badgeVariants}
              >
                <FaReact className="skill-icon" />
                <span>React</span>
              </motion.div>

              <motion.div
                className="skill-item"
                variants={badgeVariants}
              >
                <SiNodedotjs className="skill-icon" />
                <span>Node.js</span>
              </motion.div>

              <motion.div
                className="skill-item"
                variants={badgeVariants}
              >
                <SiNextdotjs className="skill-icon" />
                <span>Next.js</span>
              </motion.div>

            </div>

          </motion.div>


          <motion.div
            className="skill-category"

            variants={categoryVariants}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: false,
              amount: 0.2,
            }}
          >

            <h3>Database</h3>

            <div className="skills-grid">

              <motion.div
                className="skill-item"
                variants={badgeVariants}
              >
                <SiPostgresql className="skill-icon" />
                <span>PostgreSQL</span>
              </motion.div>

            </div>

          </motion.div>


          <motion.div
            className="skill-category"

            variants={categoryVariants}

            initial="hidden"

            whileInView="visible"

            viewport={{
              once: false,
              amount: 0.2,
            }}
          >

            <h3>Tools</h3>

            <div className="skills-grid">

              <motion.div
                className="skill-item"
                variants={badgeVariants}
              >
                <FaGitAlt className="skill-icon" />
                <span>Git</span>
              </motion.div>

              <motion.div
                className="skill-item"
                variants={badgeVariants}
              >
                <FaFigma className="skill-icon" />
                <span>Figma</span>
              </motion.div>

              <motion.div
                className="skill-item"
                variants={badgeVariants}
              >
                <SiVercel className="skill-icon" />
                <span>Vercel</span>
              </motion.div>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Skills;