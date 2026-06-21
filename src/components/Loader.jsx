import { motion } from "framer-motion";
import "../styles/Loader.css";

function Loader() {
  return (
    <motion.div
      className="loader"

      exit={{
        opacity: 0,
        filter: "blur(12px)",
        scale: 1.05,
      }}

      transition={{
        duration: 0.7,
        ease: "easeInOut",
      }}
    >

      <div className="loader-content">

        <motion.h1
          className="loader-logo"

          initial={{
            opacity: 0,
            y: 20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.6,
          }}
        >
          [<span> AF </span>]
        </motion.h1>

        <div className="loader-bar">
          <div className="loader-progress"></div>
        </div>

      </div>

    </motion.div>
  );
}

export default Loader;