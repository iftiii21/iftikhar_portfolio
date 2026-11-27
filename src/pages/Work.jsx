
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    number: '01',
    title: 'Digital Archive System',
    subtitle: 'ONGC · Internship Project',
    description:
      'A web-based archive management portal built to organize records, manage documents, and simplify information retrieval through search and barcode functionality.',
    tags: ['Node.js', 'Express', 'PostgreSQL', 'Docker'],
    category: 'FULL-STACK DEVELOPMENT',
    path: '/work/ongc-das',
    visual: 'project-visual-ongc',
  },
  {
    number: '02',
    title: 'Reliable Data Transfer over UDP',
    subtitle: 'Computer Networks · C',
    description:
      'A reliable data transfer implementation over UDP exploring packet delivery, acknowledgements, sequence numbers, retransmissions, and sliding-window protocols.',
    tags: ['C', 'UDP', 'Stop-and-Wait', 'Go-Back-N'],
    category: 'NETWORKING',
    path: '/work/reliable-udp',
    visual: 'project-visual-udp',
  },
  {
    number: '03',
    title: 'AI Gesture Studio',
    subtitle: 'Computer Vision · Python',
    description:
      'A desktop application that uses real-time hand tracking and gesture recognition to create an interactive computer vision experience.',
    tags: ['Python', 'MediaPipe', 'CustomTkinter'],
    category: 'AI & COMPUTER VISION',
    path: '/work/ai-gesture-studio',
    visual: 'project-visual-gesture',
  },
];

function Work() {
  return (
    <main className="work-page">
      <header className="work-header">
        <p className="section-eyebrow">03 — SELECTED WORK</p>

        <h1>
          Things I've
          <br />
          <span>been building.</span>
        </h1>

        <p className="work-intro">
          A collection of projects I've worked on — from full-stack
          applications and networking systems to experiments with computer
          vision. Each one has taught me something new.
        </p>

        <div className="work-count">
          <span>SELECTED PROJECTS</span>
          <span>03 PROJECTS</span>
        </div>
      </header>

      <section className="work-projects">
        {projects.map((project) => (
          <article className="work-project-card" key={project.number}>
            <Link to={project.path} className="work-project-link">
              <div className={`work-project-visual ${project.visual}`}>
                <div className="work-project-visual-inner">
                  <span className="work-project-category">
                    {project.category}
                  </span>
                  <span className="work-project-visual-number">
                    {project.number}
                  </span>
                </div>
              </div>

              <div className="work-project-info">
                <div className="work-project-title-row">
                  <div>
                    <span className="work-project-subtitle">
                      {project.subtitle}
                    </span>
                    <h2>{project.title}</h2>
                  </div>

                  <span className="work-project-arrow">
                    <ArrowUpRight size={22} />
                  </span>
                </div>

                <p className="work-project-description">
                  {project.description}
                </p>

                <div className="work-project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </Link>
          </article>
        ))}
      </section>

      <section className="work-bottom">
        <p>MORE IDEAS. MORE EXPERIMENTS. MORE TO BUILD.</p>
        <Link to="/contact">
          Have something in mind? Let's talk.
          <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Work;
