function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3>Asif Ahamed</h3>

        <p>
          Python Developer • Django Developer • Frontend Enthusiast
        </p>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="footer-bottom">
          © {new Date().getFullYear()} Asif Ahamed. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;