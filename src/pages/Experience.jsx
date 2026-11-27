
function Experience() {
  const technologies = [
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'JavaScript',
    'HTML & CSS',
    'Docker',
    'Git',
    'pgAdmin',
  ];

  const responsibilities = [
    {
      number: '01',
      title: 'Application Development',
      description:
        'Worked on the development of a web-based Digital Archive System designed to organize and manage digital archive records.',
    },
    {
      number: '02',
      title: 'Backend & Database',
      description:
        'Worked with backend routes, server-side logic and PostgreSQL database operations to support the portal functionality.',
    },
    {
      number: '03',
      title: 'Module Development',
      description:
        'Contributed to different parts of the portal, including Tape Management, Document Management, Report Management and User Management.',
    },
    {
      number: '04',
      title: 'Data Retrieval',
      description:
        'Worked on record search and barcode-based retrieval functionality to make archive data easier to access.',
    },
  ];

  return (
    <main className="experience-page">
      <header className="experience-header">
        <p className="section-eyebrow">03 — EXPERIENCE</p>
        <h1>
          Learning by doing.
          <br />
          <span>Building in the real world.</span>
        </h1>
        <p className="experience-intro">
          My first professional experience working on software development
          within an organization, turning concepts I learned into practical
          solutions.
        </p>
      </header>

      <section className="experience-overview">
        <div className="experience-company">
          <div className="experience-company-top">
            <span className="experience-dot" />
            <span>INTERNSHIP</span>
          </div>

          <h2>Oil and Natural Gas Corporation Limited</h2>
          <p className="experience-location">ONGC · Jorhat, Assam</p>

          <div className="experience-meta">
            <div>
              <span>ROLE</span>
              <p>Software Development Intern</p>
            </div>
            <div>
              <span>DURATION</span>
              <p>15 May — 15 June, 2026</p>
            </div>
            <div>
              <span>DOMAIN</span>
              <p>Software Development</p>
            </div>
          </div>
        </div>

        <div className="experience-project">
          <p className="experience-small-label">THE PROJECT</p>
          <h3>Digital Archive System</h3>
          <p>
            A web-based portal designed to manage digital archive records
            and make information easier to organize, search, retrieve
            and maintain.
          </p>
          <div className="experience-project-tags">
            <span>Web Application</span>
            <span>Backend Development</span>
            <span>Database Management</span>
          </div>
        </div>
      </section>

      <section className="experience-work">
        <div className="experience-section-heading">
          <p className="section-eyebrow">WHAT I WORKED ON</p>
          <h2>From functionality<br />to implementation.</h2>
        </div>

        <div className="experience-responsibilities">
          {responsibilities.map((item) => (
            <article className="experience-responsibility" key={item.number}>
              <span className="experience-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-tech">
        <div className="experience-section-heading">
          <p className="section-eyebrow">TOOLS & TECHNOLOGIES</p>
          <h2>My development toolkit.</h2>
        </div>

        <div className="experience-tech-list">
          {technologies.map((tech) => (
            <span className="experience-tech-item" key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </section>

      <section className="experience-learning">
        <p className="section-eyebrow">TAKEAWAYS</p>
        <h2>More than just code.</h2>
        <p>
          This experience gave me a better understanding of how software
          is developed beyond personal projects — working with existing
          systems, understanding requirements, handling data, debugging
          issues and thinking about how a solution fits into an
          organization's workflow.
        </p>
        <p>
          It was a valuable step in connecting what I learn in college
          with how software is actually built and used.
        </p>
      </section>

      <div className="experience-bottom">
        <span>SUMMER 2026</span>
        <span>ONGC · JORHAT</span>
      </div>
    </main>
  );
}

export default Experience;
