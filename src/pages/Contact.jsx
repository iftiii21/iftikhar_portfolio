import { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
function Contact() {
  const [copied, setCopied] = useState(false);

  const email = 'ifthikharsyed2111@gmail.com';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-main">
        <p className="section-eyebrow">05 — GET IN TOUCH</p>

        <div className="contact-heading">
          <h1>
            Have an idea?
            <br />
            <span>Let's make it happen.</span>
          </h1>

          <p className="contact-description">
            I'm always open to interesting projects, internship opportunities,
            collaborations or just a conversation about technology and ideas.
          </p>
        </div>

        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=ifthikharsyed2111@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-email-link"
        >
        <span>{email}</span>
        <ArrowUpRight size={24} />
        </a>

        <button className="contact-copy-button" onClick={copyEmail}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copied to clipboard' : 'Copy email address'}
        </button>
      </section>

      <section className="contact-bottom">
        <div className="contact-availability">
          <span className="availability-dot" />
          <div>
            <h3>Currently open to opportunities</h3>
            <p>Internships · Full-time roles · Collaborations · Freelance projects</p>
          </div>
        </div>

        <div className="contact-socials">
          <a
            href="https://github.com/iftiii21"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub size={18} />
            GitHub
            <ArrowUpRight size={14} />
          </a>

          <a
            href="https://linkedin.com/in/syed-iftikhar-mehdi-109b33360"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin size={18} />
            LinkedIn
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      <footer className="contact-footer">
        <span>DESIGNED & BUILT BY SYED IFTIKHAR MEHDI</span>
        <span>© 2026 — ALL RIGHTS RESERVED</span>
      </footer>
    </main>
  );
}
export default Contact;