import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="section-container">
        <h2 className="section-title">Contact Me</h2>

        <p className="contact-text">
          I'm open to opportunities in Python, Django, and Frontend Development.
          Feel free to reach out!
        </p>

        <div className="contact-grid">
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=asifahamedk786@gmail.com"
  target="_blank" rel="noreferrer" className="contact-card">
      <FaEnvelope />
  <span>Email</span>
  <p>asifahamedk786@gmail.com</p>
</a>

          <a
            href="tel:+919787613020"
            className="contact-card"
          >
            <FaPhone />
            <span>Phone</span>
            <p>+91 9787613020</p>
          </a>

          <a
            href="https://github.com/asifahamedk"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <FaGithub />
            <span>GitHub</span>
            <p>github.com/asifahamedk</p>
          </a>

          <a
            href="https://linkedin.com/in/asif-ahamed-k"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <FaLinkedin />
            <span>LinkedIn</span>
            <p>linkedin.com/in/asif-ahamed-k</p>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;