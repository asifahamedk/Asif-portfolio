function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-greeting">👋 Hi, I'm</p>

        <h1>Asif Ahamed</h1>

        <h2>
          Python Developer | Django Developer | Frontend Enthusiast
        </h2>

        <p className="hero-description">
          I build practical web applications and data-driven solutions
          using Python, Django and modern web technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a
            href="/resume.pdf"
            className="secondary-btn"
            target="_blank"
            rel="noreferrer"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;