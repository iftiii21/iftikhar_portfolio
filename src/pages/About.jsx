
function About() {
  const skills = [
    'C',
    'Java',
    'Python',
    'JavaScript',
    'React',
    'Node.js',
    'Express',
    'PostgreSQL',
    'MySQL',
    'Git & GitHub',
    'HTML & CSS',
    'Computer Networks',
  ];

  return (
    <main className="about-page">
      {/* 01 — ABOUT ME */}
      <section className="about-header">
        <span className="section-eyebrow">01 — ABOUT ME</span>
        <h1>
          More than just
          <br />
          <span>writing code.</span>
        </h1>
        <p>
          A little about who I am, what I'm learning
          and what I'm working towards.
        </p>
      </section>

      {/* 02 — WHO I AM */}
      <section className="about-intro">
        <div className="about-intro-label">
          <span className="about-number">01</span>
          <span>WHO I AM</span>
        </div>

        <div className="about-intro-content">
        <h2>
          I'm Iftikhar — a computer science student who enjoys
          building things, solving problems and figuring out how
          software works under the hood.
        </h2>

        <p>
          I'm pursuing my B.Tech in Computer Science and Engineering
          with a specialization in AI & Machine Learning at KIIT.
          My interests lie in software development, particularly
          building web applications and understanding the systems
          that make them work.
        </p>

        <p>
          I've worked on a full-stack digital archive system during
          my internship at ONGC, and I'm currently exploring areas
          like networking, backend development and computer vision
          through my own projects.
        </p>

        <p>
          I learn best by building, breaking things, debugging them
          and trying again. I'm still exploring where I want to
          specialize, but I enjoy the process of turning an idea
          into something that actually works.
        </p>
        </div>
      </section>

      {/* 03 — MY TOOLKIT */}
      <section className="about-skills">
        <div className="about-intro-label">
          <span className="about-number">02</span>
          <span>TECH I'VE WORKED WITH</span>
        </div>

        <div className="about-skills-content">
          <h2>My toolkit.</h2>
          <p className="about-muted">
            Technologies I've used, explored or am currently learning.
          </p>

          <div className="about-skill-grid">
            {skills.map((skill) => (
              <div className="about-skill-item" key={skill}>
                <span className="skill-indicator"></span>
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — EDUCATION */}
      <section className="about-education">
        <div className="about-intro-label">
          <span className="about-number">03</span>
          <span>EDUCATION</span>
        </div>

        <div className="about-education-content">
          <h2>Where I've studied.</h2>

          <div className="about-timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-details">
              <span className="timeline-date">2024 — 2028</span>
              <h3>B.Tech — Computer Science & Engineering</h3>
              <p>Kalinga Institute of Industrial Technology (KIIT)</p>
              <span className="timeline-tag">AI & Machine Learning</span>
            </div>
          </div>

          <div className="about-timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-details">
              <span className="timeline-date">2022 — 2024</span>
              <h3>Higher Secondary — Class XI & XII</h3>
              <p>Pragya Academy</p>
              <span className="timeline-tag">Science Stream</span>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — EXPERIENCE */}
      <section className="about-education">
        <div className="about-intro-label">
          <span className="about-number">04</span>
          <span>EXPERIENCE</span>
        </div>

        <div className="about-education-content">
          <h2>Where I've worked.</h2>

          <div className="about-timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-details">
              <span className="timeline-date">MAY — JUNE 2026</span>
              <h3>Software Development Intern</h3>
              <p>Oil and Natural Gas Corporation (ONGC), Jorhat</p>
              <span className="timeline-tag">Digital Archive System</span>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — OUTSIDE THE CODE */}
      <section className="about-interests">
        <div className="about-intro-label">
          <span className="about-number">05</span>
          <span>OUTSIDE THE CODE</span>
        </div>

        <div className="about-interests-content">
          <h2>Things I enjoy.</h2>

          <div className="interest-list">
            <div className="interest-item">
              <span>01</span>
              <h3>Badminton</h3>
              <p>
                I've competed at the national level, and badminton has taught me
                discipline, consistency and how to stay competitive.
              </p>
            </div>

            <div className="interest-item">
              <span>02</span>
              <h3>Music & Instruments</h3>
              <p>Exploring music and learning to play musical instruments.</p>
            </div>

            <div className="interest-item">
              <span>03</span>
              <h3>Gaming</h3>
              <p>Into immersive games, open worlds, and building virtual worlds.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 07 — LANGUAGES */}
      <section className="about-languages">
        <div className="about-intro-label">
          <span className="about-number">06</span>
          <span>LANGUAGES</span>
        </div>

        <div className="languages-content">
          <h2>Words connect us.</h2>

          <div className="language-list">
            <div className="language-item">
              <span>EN</span>
              <p>English</p>
            </div>

            <div className="language-item">
              <span>HI</span>
              <p>Hindi</p>
            </div>

            <div className="language-item">
              <span>AS</span>
              <p>Assamese</p>
            </div>

            <div className="language-item">
              <span>DE</span>
              <p>German</p>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="about-bottom">
        <h2>Still learning. Always building.</h2>
        <p>And there's a lot more I want to create.</p>
      </section>
    </main>
  );
}

export default About;
