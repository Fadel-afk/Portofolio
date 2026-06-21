import "../styles/Projects.css";
import { motion } from "framer-motion";

function Projects() {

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

  const containerVariants = {
    hidden: {
    },

    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: .95,
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,

      transition: {
        duration: 0.7,
        delay: 0.1,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="projects"
      className="projects"
    >

      <motion.div
        className="projects-header"

        variants={titleVariants}

        initial="hidden"

        whileInView="visible"

        viewport={{
          once: false,
          amount: 0.3,
        }}
      >

        <h2>
          [<span> Projects </span>]
        </h2>

        <p>
          Think. Build. Ship.
        </p>

      </motion.div>
      <div className="project-container">
        <motion.div
          className="projects-grid"

          variants={containerVariants}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: false,
            amount: 0.2,
          }}
        >

          <motion.div
            className="project-card featured"
            variants={cardVariants}

            whileHover={{
              y: -8,
              scale: 1.02,
            }}

            transition={{
              duration: 0.25,
            }}

          >

            <div className="project-image">

              <img
                src="https://ik.imagekit.io/ahmfdl/image_2026-06-21_151539024.webp"
                alt="Project Preview"
              />

            </div>

            <div className="project-content">

              <h3>
                VideoBelajar
              </h3>

              <p>
                A responsive learning platform UI built with React.js, featuring course categories, video listings, and a modern user experience. This project focuses on frontend development only.
              </p>

              <div className="project-tags">

                <span>React.js</span>
                <span>JavaScript</span>
                <span>Vite</span>
                <span>HTML5</span>
                <span>CSS3</span>

              </div>

              <div className="project-links">

                <a href="https://github.com/Fadel-afk/video-belajar-adv.git" target="_blank">
                  Github
                </a>

              </div>

            </div>

          </motion.div>

          <motion.div
            className="project-card coming-soon"
            variants={cardVariants}

            whileHover={{
              y: -8,
              scale: 1.02,
            }}

            transition={{
              duration: 0.25,
            }}
          >

            <div className="coming-badge">
              SOON
            </div>

            <h3>
              Coming Soon
            </h3>

            <p>
              Another project is currently under
              development. Stay tuned for future
              updates.
            </p>

          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

export default Projects;