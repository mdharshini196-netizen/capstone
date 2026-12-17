import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants.js';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Know your rights. Find help. Close to home.</h1>
            <p className="lead">
              A free guide to women&rsquo;s rights, government schemes, helplines and support
              organisations, kept up to date by our team. No sign-up needed.
            </p>
            <Link to="/resources" className="btn">Browse all resources</Link>
          </div>
          <aside className="sos" aria-label="Emergency numbers">
            <p>In danger right now?</p>
            <a href="tel:112" className="sos-row"><strong>112</strong><span>Police, fire and ambulance</span></a>
            <a href="tel:181" className="sos-row"><strong>181</strong><span>Women Helpline, 24x7</span></a>
          </aside>
        </div>
      </section>

      <section className="container section">
        <h2>Find what you need</h2>
        <div className="grid cats">
          {CATEGORIES.map((c) => (
            <Link key={c.name} to={`/resources?category=${encodeURIComponent(c.name)}`} className="cat">
              <h3>{c.name}</h3>
              <p>{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
