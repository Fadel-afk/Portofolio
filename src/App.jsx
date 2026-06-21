import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Loader from "./components/Loader";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Fluid from "./components/Fluid";
import FloatingParticles from "./components/FloatingParticles";


function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);

  }, []);

  return (
    <>

      <AnimatePresence mode="wait">

        {loading ? (

          <Loader key="loader" />

        ) : (

          <motion.div
            key="website"

            initial={{
              opacity: 0,
              y: 40,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          >

            <Fluid 
              colors={[
                "rgb(67, 56, 202)",
                "rgb(99, 102, 241)",
                "rgb(56, 189, 248)"
              ]}
              speed={0.2}
              scale={1.5}
            />

            <Navbar />

            <Hero />
            <About />
            <Projects />
            <Skills />
            <Contact />
            <Footer />

          </motion.div>

        )}

      </AnimatePresence>

    </>
  );
}

export default App;