import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Brain,
  Camera,
  Hand,
  Monitor,
  Eye,
  Layers,
} from 'lucide-react';

const features = [
  {
    icon: Camera,
    title: 'Live Camera Detection',
    description:
      'Capture real-time hand movements through a webcam feed.',
  },
  {
    icon: Hand,
    title: 'Gesture Recognition',
    description:
      'Recognize hand gestures using hand landmark tracking.',
  },
  {
    icon: Monitor,
    title: 'Interactive Interface',
    description:
      'Display gesture detection and visual feedback through a desktop interface.',
  },
  {
    icon: Eye,
    title: 'Computer Vision',
    description:
      'Process visual input and track hand movements in real time.',
  },
];

function AIGestureStudio() {
  return (
    <main className="case-page">
      <div className="case-container">
        <Link to="/work" className="case-back">
          <ArrowLeft size={16} />
          Back to selected work
        </Link>

        <header className="case-hero">
          <span className="section-eyebrow">03 — PERSONAL PROJECT</span>

          <h1>
            AI Gesture
            <br />
            <span>Studio.</span>
          </h1>

          <p className="case-lead">
            A computer vision application that transforms hand gestures
            into interactive input using real-time hand tracking and
            gesture recognition.
          </p>

          <div className="case-meta">
            <div>
              <span>PROJECT TYPE</span>
              <p>Computer Vision</p>
            </div>
            <div>
              <span>LANGUAGE</span>
              <p>Python</p>
            </div>
            <div>
              <span>LIBRARIES</span>
              <p>MediaPipe · OpenCV</p>
            </div>
            <div>
              <span>INTERFACE</span>
              <p>CustomTkinter</p>
            </div>
          </div>
        </header>

        <section className="case-visual gesture-visual">
          <div className="gesture-visual-inner">
            <div className="gesture-orbit">
              <div className="gesture-orbit-ring ring-one" />
              <div className="gesture-orbit-ring ring-two" />

              <div className="gesture-center">
                <Hand size={76} strokeWidth={1.2} />
                <span>GESTURE AI</span>
              </div>

              <div className="gesture-node node-one">
                <Camera size={18} />
              </div>

              <div className="gesture-node node-two">
                <Brain size={18} />
              </div>

              <div className="gesture-node node-three">
                <Layers size={18} />
              </div>
            </div>

            <div className="case-visual-caption">
              <span>HAND TRACKING</span>
              <span>VISION · DETECTION · INTERACTION</span>
            </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-label">
            <span>01</span>
            <p>OVERVIEW</p>
          </div>

          <div className="case-section-content">
            <h2>Turning hand movements into interaction.</h2>
            <p>
              AI Gesture Studio explores how computer vision can be used
              to recognize and interpret hand movements. Using a webcam
              and hand landmark detection, the application identifies
              gestures and provides a foundation for gesture-based
              interaction without relying on traditional input devices.
            </p>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-label">
            <span>02</span>
            <p>FEATURES</p>
          </div>

          <div className="case-section-content">
            <h2>Vision meets interaction.</h2>

            <div className="case-modules">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <article className="case-module" key={feature.title}>
                    <span className="case-module-number">
                      0{index + 1}
                    </span>
                    <Icon size={21} />
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-label">
            <span>03</span>
            <p>TECH STACK</p>
          </div>

          <div className="case-section-content">
            <h2>Built with computer vision tools.</h2>

            <div className="case-tech-grid">
              <div>
                <Brain size={20} />
                <span>Python</span>
              </div>
              <div>
                <Eye size={20} />
                <span>MediaPipe</span>
              </div>
              <div>
                <Camera size={20} />
                <span>OpenCV</span>
              </div>
              <div>
                <Monitor size={20} />
                <span>CustomTkinter</span>
              </div>
            </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-label">
            <span>04</span>
            <p>WHAT I LEARNED</p>
          </div>

          <div className="case-section-content">
            <h2>Making computer vision practical.</h2>
            <p>
              Building this project helped me explore real-time image
              processing, hand landmark detection, gesture logic, and
              the challenges of translating camera input into stable
              interactions. It also taught me the importance of
              responsiveness, accuracy, and usability when building
              interactive applications.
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

export default AIGestureStudio;