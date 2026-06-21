import "../styles/FloatingParticles.css";

function FloatingParticles() {

  const particles = Array.from({ length: 25 });

  return (
    <div className="floating-particles">

      {particles.map((_, index) => {

        const size = 2 + Math.random() * 4;

        return (
          <span
            key={index}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,

              width: `${size}px`,
              height: `${size}px`,

              opacity: 0.2 + Math.random() * 0.8,

              "--x": `${-300 + Math.random() * 600}px`,
              "--y": `${-250 + Math.random() * 500}px`,

              animationDuration: `${8 + Math.random() * 12}s`,
              animationDelay: `-${Math.random() * 20}s`,
            }}
          />
        );
      })}

    </div>
  );
}

export default FloatingParticles;