
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Network,
  RefreshCw,
  Send,
  ShieldCheck,
  Timer,
  Layers,
} from 'lucide-react';

const features = [
  {
    icon: Send,
    title: 'Stop-and-Wait ARQ',
    description:
      'Reliable packet delivery using acknowledgements, sequence numbers, and retransmission when packets are lost.',
  },
  {
    icon: Layers,
    title: 'Go-Back-N ARQ',
    description:
      'Sliding-window transmission that allows multiple packets to be sent before receiving acknowledgements.',
  },
  {
    icon: Timer,
    title: 'Timeout & Retransmission',
    description:
      'Detect missing acknowledgements through timeout mechanisms and retransmit packets when required.',
  },
  {
    icon: ShieldCheck,
    title: 'Error & Loss Handling',
    description:
      'Handle unreliable network conditions while maintaining reliable data transfer over UDP.',
  },
];

function ReliableUDP() {
  return (
    <main className="case-page">
      <div className="case-container">
        <Link to="/work" className="case-back">
          <ArrowLeft size={16} />
          Back to selected work
        </Link>

        <header className="case-hero">
          <span className="section-eyebrow">02 — NETWORKING PROJECT</span>

          <h1>
            Reliable Data
            <br />
            <span>Transfer over UDP.</span>
          </h1>

          <p className="case-lead">
            Implementing reliable data transfer over an unreliable UDP
            connection using acknowledgements, sequence numbers,
            retransmissions, and sliding-window protocols.
          </p>

          <div className="case-meta">
            <div>
              <span>PROJECT TYPE</span>
              <p>Computer Networks</p>
            </div>
            <div>
              <span>LANGUAGE</span>
              <p>C</p>
            </div>
            <div>
              <span>PROTOCOL</span>
              <p>UDP</p>
            </div>
            <div>
              <span>FOCUS</span>
              <p>Reliable Data Transfer</p>
            </div>
          </div>
        </header>

        <section className="case-visual udp-visual">
          <div className="udp-visual-grid">
            <div className="udp-node udp-sender">
              <Send size={24} />
              <span>SENDER</span>
            </div>

            <div className="udp-packet-flow">
              <div className="udp-packet-line">
                <span className="udp-packet">DATA</span>
                <span className="udp-packet">DATA</span>
                <span className="udp-packet">DATA</span>
              </div>

              <div className="udp-packet-line udp-ack-line">
                <span className="udp-packet">ACK</span>
                <span className="udp-packet">ACK</span>
              </div>
            </div>

            <div className="udp-node udp-receiver">
              <Network size={24} />
              <span>RECEIVER</span>
            </div>

            <div className="udp-visual-caption">
              <span>RELIABLE DATA TRANSFER</span>
              <span>SEQUENCE · ACK · RETRANSMISSION</span>
            </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-label">
            <span>01</span>
            <p>OVERVIEW</p>
          </div>

          <div className="case-section-content">
            <h2>Making UDP reliable.</h2>
            <p>
              UDP provides fast communication but does not guarantee
              delivery, ordering, or retransmission of lost packets.
              This project explores how reliability can be implemented
              at the application layer by building mechanisms on top
              of UDP.
            </p>
            <p>
              The implementation focuses on understanding how data
              transfer protocols detect loss, track packet progress,
              acknowledge received data, and recover from transmission
              failures.
            </p>
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-label">
            <span>02</span>
            <p>PROTOCOLS</p>
          </div>

          <div className="case-section-content">
            <h2>Two approaches to reliability.</h2>
            <p className="case-section-intro">
              The project implements reliable transmission mechanisms
              using two different ARQ approaches.
            </p>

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
            <p>IMPLEMENTATION</p>
          </div>

          <div className="case-section-content">
            <h2>Building the protocol logic.</h2>

            <div className="case-contributions">
              <article>
                <h3>Packet handling</h3>
                <p>
                  Structured data packets with the information needed
                  to manage transmission and track packet progress.
                </p>
              </article>

              <article>
                <h3>Sequence numbers</h3>
                <p>
                  Track transmitted packets and distinguish new data
                  from retransmitted packets.
                </p>
              </article>

              <article>
                <h3>Acknowledgements</h3>
                <p>
                  Use ACK packets to communicate successful reception
                  between sender and receiver.
                </p>
              </article>

              <article>
                <h3>Sliding window</h3>
                <p>
                  Manage transmission windows to support multiple
                  outstanding packets in Go-Back-N.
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
            <h2>Built close to the network.</h2>

            <div className="case-tech-grid">
              <div>
                <Network size={20} />
                <span>C</span>
              </div>
              <div>
                <Layers size={20} />
                <span>UDP Sockets</span>
              </div>
              <div>
                <RefreshCw size={20} />
                <span>ARQ Protocols</span>
              </div>
              <div>
                <Timer size={20} />
                <span>Timeouts</span>
              </div>
              <div>
                <ShieldCheck size={20} />
                <span>ACK Handling</span>
              </div>
              <div>
                <Send size={20} />
                <span>Packet Transfer</span>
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
            <h2>Understanding what reliability really means.</h2>
            <p>
              This project helped me understand the mechanisms behind
              reliable communication, including packet loss, sequence
              numbering, acknowledgements, retransmission, and
              sliding-window flow control.
            </p>
            <p>
              It also gave me practical experience working with
              socket programming in C and understanding how transport
              protocols behave when network delivery cannot be
              guaranteed.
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

export default ReliableUDP;
