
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
      'Send one packet at a time and wait for its acknowledgement before transmitting the next, with retransmission on timeout.',
  },
  {
    icon: Layers,
    title: 'Go-Back-N ARQ',
    description:
      'Use a sliding window to transmit multiple packets without waiting for individual acknowledgements, improving transmission efficiency.',
  },
  {
    icon: Timer,
    title: 'Timeout & Retransmission',
    description:
      'Use timeout mechanisms to detect unacknowledged transmissions and trigger retransmission when packets or acknowledgements are lost.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Delivery',
    description:
      'Handle packet loss, acknowledgements and retransmissions to provide reliable data transfer on top of UDP.',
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
                <h3>Socket programming</h3>
                <p>
                  Implemented sender and receiver communication using UDP
                  sockets in C, handling packet transmission and reception
                  between endpoints.
                </p>
              </article>

              <article>
                <h3>Packet structure</h3>
                <p>
                  Designed packet structures to carry data and protocol
                  information required for communication, including sequence
                  numbers and acknowledgement handling.
                </p>
              </article>

              <article>
                <h3>Reliability mechanisms</h3>
                <p>
                  Implemented acknowledgement-based delivery and timeout-driven
                  retransmission to handle lost packets and recover from
                  unsuccessful transmissions.
                </p>
              </article>

              <article>
                <h3>Sliding-window transmission</h3>
                <p>
                  Implemented Go-Back-N window-based transmission to allow
                  multiple packets in transit while managing acknowledgements
                  and retransmissions.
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
              Building this project helped me understand why UDP alone
              isn't enough when reliable data delivery is required.
              Implementing acknowledgements, sequence numbers and
              retransmission made these networking concepts much clearer
              than studying them only theoretically.
            </p>

            <p>
              I also gained hands-on experience with C socket programming,
              managing sender and receiver logic, handling packet loss and
              implementing different approaches to reliable transmission.
              It helped me connect the concepts I learned in computer
              networks with how they actually work in code.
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
