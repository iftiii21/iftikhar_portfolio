import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <main className="home-page">
      <section className="hero">

        {/* LEFT CONTENT */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="status-dot"></span>
            SOFTWARE DEVELOPER · STUDENT · BUILDER
          </div>

          <h1>
            Building things
            <br />
            that live beyond
            <br />
            <span className="hero-highlight">the screen.</span>
          </h1>

          <p className="hero-description">
            I'm Iftikhar — a computer science student interested in
            software development, web technologies, and building things
            that solve real problems.
          </p>

          <div className="hero-actions">
            <Link to="/work" className="button-primary">
            Explore my work <span>↗</span>
            </Link>

            <Link to="/about" className="button-secondary">
            More about me
            </Link>

            <a href="/resume.pdf" download="Syed_Iftikhar_Mehdi_Resume.pdf" className="button-secondary">
            Download Resume <span>↓</span>
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/iftiii21"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://linkedin.com/in/syed-iftikhar-mehdi-109b33360"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
          </div>

        </div> {/* closes hero-content */}

        {/* RIGHT VISUAL */}
        <div className="hero-visual">
          <div className="visual-label visual-label-top">
            <span>CREATIVE DEVELOPER</span>
            <span>001 — 2026</span>
          </div>

          <div className="orb-scene">
            <div className="orb-ring ring-one"></div>
            <div className="orb-ring ring-two"></div>
            <div className="orb-ring ring-three"></div>

            <div className="orb">
              <div className="orb-inner"></div>
            </div>

            <div className="orb-core"></div>
          </div>

          <div className="visual-label visual-label-bottom">
            <span>DESIGNING</span>
            <span>DEVELOPING</span>
            <span>EXPLORING</span>
          </div>
        </div>

      </section>
      
            {/* SELECTED WORK SECTION */}
      <section className="selected-work">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">02 — SELECTED PROJECTS</span>
            <h2>Things I've <span>built.</span></h2>
          </div>

          <Link to="/work" className="view-all-link">
            View all projects <span>↗</span>
          </Link>
        </div>

        <div className="project-grid">

          {/* PROJECT 01 */}
          <Link to="/work" className="project-card project-card-ongc">
            <div className="project-card-top">
              <span>01 / FULL-STACK DEVELOPMENT</span>
              <span className="project-arrow">↗</span>
            </div>

            <div className="project-preview ongc-preview">
              <div className="preview-window">
                <div className="preview-window-bar">
                  <span></span><span></span><span></span>
                  <small>Digital Archive System</small>
                </div>
                <div className="preview-dashboard">
                  <div className="preview-sidebar">
                    <div className="preview-logo">DAS.</div>
                    <div className="preview-side-line active"></div>
                    <div className="preview-side-line"></div>
                    <div className="preview-side-line"></div>
                    <div className="preview-side-line"></div>
                  </div>
                  <div className="preview-main">
                    <div className="preview-title">Archive Dashboard</div>
                    <div className="preview-stats">
                      <div></div><div></div><div></div>
                    </div>
                    <div className="preview-table">
                      <div></div><div></div><div></div><div></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="project-info">
              <div>
                <h3>Digital Archive System</h3>
                <p>Enterprise archive & management portal</p>
              </div>
              <span className="project-year">2026</span>
            </div>

            <div className="project-tags">
              <span>Node.js</span>
              <span>Express</span>
              <span>PostgreSQL</span>
            </div>
          </Link>

          {/* PROJECT 02 */}
          <Link to="/work" className="project-card project-card-udp">
            <div className="project-card-top">
              <span>02 / SYSTEMS & NETWORKING</span>
              <span className="project-arrow">↗</span>
            </div>

            <div className="project-preview udp-preview">
              <div className="udp-visual">
                <div className="udp-node sender">
                  <span>01</span>
                  <strong>Sender</strong>
                </div>

                <div className="udp-transmission">
                  <div className="packet packet-one">PKT_01</div>
                  <div className="packet packet-two">PKT_02</div>
                  <div className="packet packet-three">PKT_03</div>
                  <div className="transmission-line"></div>
                  <span className="transmission-label">UDP TRANSMISSION</span>
                </div>

                <div className="udp-node receiver">
                  <span>02</span>
                  <strong>Receiver</strong>
                </div>
              </div>
            </div>

            <div className="project-info">
              <div>
                <h3>Reliable UDP</h3>
                <p>Reliable data transfer over UDP</p>
              </div>
              <span className="project-year">2026</span>
            </div>

            <div className="project-tags">
              <span>C</span>
              <span>Socket Programming</span>
              <span>Networking</span>
            </div>
          </Link>

          {/* PROJECT 03 */}
          <Link to="/work" className="project-card project-card-gesture">
            <div className="project-card-top">
              <span>03 / AI & COMPUTER VISION</span>
              <span className="project-arrow">↗</span>
            </div>

            <div className="project-preview gesture-preview">
              <div className="gesture-interface">
                <div className="gesture-topbar">
                  <span>GESTURE STUDIO</span>
                  <span className="gesture-live"><i></i> LIVE</span>
                </div>
                <div className="gesture-center">
                  <div className="gesture-hand">
                    <span>✳</span>
                  </div>
                  <div className="gesture-orbit"></div>
                  <div className="gesture-orbit orbit-small"></div>
                </div>
                <div className="gesture-footer">
                  <span>HAND TRACKING</span>
                  <span>ACTIVE ●</span>
                </div>
              </div>
            </div>

            <div className="project-info">
              <div>
                <h3>AI Gesture Studio</h3>
                <p>Real-time hand gesture recognition</p>
              </div>
              <span className="project-year">2025</span>
            </div>

            <div className="project-tags">
              <span>Python</span>
              <span>MediaPipe</span>
              <span>OpenCV</span>
            </div>
          </Link>

        </div>
      </section>
      
      <div className="hero-bottom-note">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line"></span>
      </div>
    </main>
  );
}

export default Home;
