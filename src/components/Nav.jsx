export default function Nav() {
  return (
    <nav className="primary">
      <div className="wrap">
        <a className="brand" href="#top">
          <span className="brand-mark">B</span>
          <span className="brand-name">bugbook<span className="dot">.</span></span>
        </a>
        <div className="nav-links">
          <a href="#product">Product</a>
          <a href="#visie">Visie</a>
          <a href="#uniek">Waarom Bugbook</a>
          <a href="#prijzen">Prijzen</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-cta">
          <a className="btn btn-ghost" href="#contact">Demo aanvragen</a>
          <a className="btn btn-accent" href="#prijzen">Start gratis trial <span className="arr">→</span></a>
        </div>
      </div>
    </nav>
  );
}
