export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <span className="badge"><span className="pulse"></span> Privacy-first · Made in Belgium 🇧🇪</span>
          <h1 className="headline">
            Bugs vangen.<br />
            Oplossingen <em>onthouden.</em><br />
            Data in Europa.
          </h1>
          <p className="lede">
            Bugbook is een cloud-gebaseerde kennisbeheertool die bugs en hun oplossingen
            centraal synchroniseert. Real-time samenwerking met een Europese AI-coding agent,
            naadloos geïntegreerd in jouw lokale workflow — zonder dat één byte de EU verlaat.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#prijzen">14 dagen gratis proberen <span className="arr">→</span></a>
            <a className="btn btn-ghost" href="#contact">Boek een demo</a>
          </div>
          <div className="hero-meta">
            <div className="row"><span className="check">✓</span> Geen creditcard nodig</div>
            <div className="row"><span className="check">✓</span> 1-click import vanuit Jira / GitHub</div>
            <div className="row"><span className="check">✓</span> €50/maand · hele team</div>
          </div>
        </div>

        <div className="terminal" aria-hidden="true">
          <div className="terminal-bar">
            <div className="dots"><span className="r"></span><span className="y"></span><span className="g"></span></div>
            <div className="tab-title">~/projects/checkout-api · bugbook sync</div>
            <div style={{ color: 'oklch(0.55 0.01 270)', fontSize: '11px' }}>EU-WEST-1</div>
          </div>
          <div className="terminal-body">
            <div className="t-row"><span className="gut">$</span><span><span className="t-key">bugbook</span> sync --watch</span></div>
            <div className="t-row"><span className="gut"></span><span className="t-com"># 3 bugs gesynchroniseerd · 1 nieuwe regressie</span></div>
            <div className="t-row" style={{ marginTop: '8px' }}>
              <span className="gut">→</span>
              <span><span className="t-tag-bug">BUG-247</span> "Stripe webhook retry loop"</span>
            </div>
            <div className="t-row">
              <span className="gut"></span>
              <span style={{ paddingLeft: '8px', color: 'oklch(0.7 0.01 270)' }}>
                status: <span className="t-key">resolved</span> · door <span className="t-str">"@ann"</span> · 12 min geleden
              </span>
            </div>
            <div className="t-row" style={{ marginTop: '8px' }}>
              <span className="gut">→</span>
              <span><span className="t-tag-eu">BUG-251</span> "Idempotency key collision"</span>
            </div>
            <div className="t-row">
              <span className="gut"></span>
              <span style={{ paddingLeft: '8px', color: 'oklch(0.7 0.01 270)' }}>
                status: <span className="t-str">"in review"</span> · sync naar VS Code...
              </span>
            </div>
            <div className="ai-line">
              <div className="ai-dot">AI</div>
              <div>
                <strong style={{ color: 'var(--accent)' }}>Bugbook Agent · EU</strong><br />
                <span style={{ color: 'oklch(0.7 0.01 270)' }}>
                  Ik herken dit patroon uit BUG-119 (vorige maand).
                  Voorgestelde fix: idempotency-key TTL verhogen naar 24u in{' '}
                  <code style={{ color: 'var(--accent)' }}>stripe-handler.ts:84</code>.
                </span>
                <span className="caret"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
