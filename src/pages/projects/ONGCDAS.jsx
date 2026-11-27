import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Archive,
  Barcode,
  Database,
  FileText,
  Layers,
  Search,
  Users,
} from 'lucide-react';

const modules = [
  {
    icon: Archive,
    title: 'Tape Management',
    description:
      'Create new archive records, update existing entries, search records and retrieve information through barcode-based lookup.',
  },
  {
    icon: FileText,
    title: 'Document Management',
    description:
      'Manage document-related archive information and maintain organized records within the digital archive system.',
  },
  {
    icon: Layers,
    title: 'Report Management',
    description:
      'Generate monthly reports based on date ranges and support reporting workflows through reminder notices.',
  },
  {
    icon: Users,
    title: 'User Management',
    description:
      'Manage user information and support user administration within the archive portal.',
  },
];

function ONGCDAS() {
  return (
    <main className="case-page">
      <div className="case-container">
        <Link to="/work" className="case-back">
          <ArrowLeft size={16} />
          Back to selected work
        </Link>

        <header className="case-hero">
          <span className="section-eyebrow">01 — INTERNSHIP PROJECT</span>

          <h1>
            Digital Archive
            <br />
            <span>System.</span>
          </h1>

          <p className="case-lead">
            A web-based portal developed during my internship at ONGC to
            organize digital archive records, manage information and
            simplify data retrieval.
          </p>

          <div className="case-meta">
            <div>
              <span>ORGANIZATION</span>
              <p>ONGC · Jorhat, Assam</p>
            </div>
            <div>
              <span>ROLE</span>
              <p>Software Development Intern</p>
            </div>
            <div>
              <span>DURATION</span>
              <p>15 May — 15 June 2026</p>
            </div>
            <div>
              <span>DOMAIN</span>
              <p>Full-Stack Development</p>
            </div>
          </div>
        </header>

        <section className="case-visual">
          <div className="case-visual-grid">
            <div className="case-visual-orb">
              <span>DAS</span>
            </div>
            <div className="case-visual-caption">
              <span>ARCHIVE MANAGEMENT</span>
              <span>RECORDS · SEARCH · RETRIEVAL</span>
            </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-label">
            <span>01</span>
            <p>OVERVIEW</p>
          </div>

          <div className="case-section-content">
            <h2>Making archive data easier to manage.</h2>
            <p>
              The Digital Archive System (DAS) is a web application designed
              to help manage digital archive information within an
              organizational workflow. During my internship, I worked on
              different parts of the portal, contributing to application
              functionality, backend logic, database operations and
              information retrieval.
            </p>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-label">
            <span>02</span>
            <p>FUNCTIONALITY</p>
          </div>

          <div className="case-section-content">
            <h2>Different modules. One system.</h2>
            <p className="case-section-intro">
              The portal was divided into modules to handle different
              archive-related workflows.
            </p>

            <div className="case-modules">
              {modules.map((module, index) => {
                const Icon = module.icon;

                return (
                  <article className="case-module" key={module.title}>
                    <span className="case-module-number">
                      0{index + 1}
                    </span>
                    <Icon size={21} />
                    <h3>{module.title}</h3>
                    <p>{module.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-label">
            <span>03</span>
            <p>MY CONTRIBUTIONS</p>
          </div>

          <div className="case-section-content">
            <h2>Working across the application.</h2>

            <div className="case-contributions">
              <article>
                <h3>Record creation workflow</h3>
                <p>
                  Implemented a multi-step record entry workflow where archive
                  information is entered, reviewed and confirmed before being
                  saved to the database.
                </p>
              </article>

              <article>
                <h3>Backend & API development</h3>
                <p>
                  Worked on Express.js routes and backend logic to handle
                  archive records, update operations and application workflows.
                </p>
              </article>

              <article>
                <h3>Database integration</h3>
                <p>
                  Worked with PostgreSQL queries, database schemas and data
                  handling to ensure the backend functionality aligned with
                  the application's database structure.
                </p>
              </article>

              <article>
                <h3>Barcode & search functionality</h3>
                <p>
                  Contributed to barcode generation, barcode-based record
                  lookup and search functionality to make archive information
                  easier to retrieve.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-label">
            <span>04</span>
            <p>TECH STACK</p>
          </div>

          <div className="case-section-content">
            <h2>Tools behind the system.</h2>

            <div className="case-tech-grid">
            <div>
              <Layers size={20} />
              <span>React</span>
            </div>
            <div>
              <Layers size={20} />
              <span>Node.js</span>
            </div>
            <div>
              <Code2Fallback />
              <span>Express.js</span>
            </div>
            <div>
              <FileText size={20} />
              <span>JavaScript</span>
            </div>
            <div>
              <Database size={20} />
              <span>PostgreSQL</span>
            </div>
            <div>
              <Search size={20} />
              <span>pgAdmin</span>
            </div>
          </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-label">
            <span>05</span>
            <p>KEY LEARNINGS</p>
          </div>

          <div className="case-section-content">
            <h2>More than building features.</h2>
            <p>
              Working on this project gave me a better understanding of how
              a real-world application is developed and maintained. I got to
              work with an existing system, understand its requirements,
              trace issues across the frontend, backend and database, and
              implement changes that fit into the overall workflow.
            </p>
            <p>
              It also improved my debugging skills and made me more comfortable
              working with APIs, database operations and application logic.
              Most importantly, I learned that building software isn't just
              about making features work — it's about making them work reliably
              within a larger system.
            </p>
          </div>
        </section>

        <footer className="case-footer">
          <p>MORE PROJECTS</p>
          <Link to="/work">
            Explore other work
            <ArrowUpRight size={18} />
          </Link>
        </footer>
      </div>
    </main>
  );
}

// Alias helper for the tech-stack icon.
function Code2Fallback() {
  return <Layers size={20} />;
}

export default ONGCDAS;
