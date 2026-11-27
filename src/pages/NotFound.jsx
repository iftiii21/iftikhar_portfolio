import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="not-found">
      <p className="not-found-label">ERROR 404 — WRONG TURN</p>

      <h1>
        Well, this is <span>awkward.</span>
      </h1>

      <p className="not-found-description">
        I built the portfolio, but apparently not this page.
        Let's get you somewhere that actually exists.
      </p>

      <Link to="/" className="button-primary">
        ← Back to Home
      </Link>

      <p className="not-found-footer">
        Even my bugs have better places to be.
      </p>
    </section>
  );
}

export default NotFound;